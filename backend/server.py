from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient, DESCENDING
from bson import ObjectId
from pydantic import BaseModel
from typing import Optional, List
import os
from datetime import datetime
import re
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Universal Consultancy API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
client = MongoClient(MONGO_URL)
db = client.universal_consultancy

ADMIN_KEY = os.environ.get("ADMIN_KEY", "uc_admin_2024")


def serialize_doc(doc):
    if doc is None:
        return None
    result = {}
    for key, value in doc.items():
        if key == "_id":
            result["id"] = str(value)
        elif isinstance(value, datetime):
            result[key] = value.isoformat()
        elif isinstance(value, ObjectId):
            result[key] = str(value)
        else:
            result[key] = value
    return result


def generate_slug(title: str) -> str:
    slug = title.lower()
    slug = re.sub(r"[^a-z0-9\s-]", "", slug)
    slug = re.sub(r"\s+", "-", slug.strip())
    slug = re.sub(r"-+", "-", slug)
    return slug


class ContactSubmission(BaseModel):
    name: str
    email: str
    phone: Optional[str] = ""
    subject: Optional[str] = ""
    message: str
    office: Optional[str] = "Manchester"


class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    content: str
    author: str
    category: str
    image_url: Optional[str] = ""
    tags: List[str] = []
    admin_key: Optional[str] = ""


COURSES_SEED = [
    {"title": "Business Management", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Manchester", "subject": "Business", "intake": "September / January", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "A comprehensive business degree covering management, marketing, finance and strategy. Perfect for aspiring entrepreneurs and business professionals.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "Business Management", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Birmingham", "subject": "Business", "intake": "September / January", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "A comprehensive business degree covering management, marketing, finance and strategy.", "universities": ["Birmingham City University", "University of Wolverhampton"]},
    {"title": "Computing & IT", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Manchester", "subject": "Computing", "intake": "September / January", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Develop skills in software development, networking, cybersecurity and database management for a career in tech.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "Health and Social Care", "level": "HND", "duration": "2 Years", "type": "uk", "city": "Manchester", "subject": "Health", "intake": "September / January", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Gain practical skills to work in health and social care settings. Opens pathways to nursing, social work and management roles.", "universities": ["University of Bolton", "Staffordshire University"]},
    {"title": "Hospitality Management", "level": "HND", "duration": "2 Years", "type": "uk", "city": "London", "subject": "Hospitality", "intake": "September / January", "entry": "No formal qualifications required", "fee": "£9,250/year (Student Loan Available)", "description": "Prepare for a successful career in hotels, restaurants and event management with this industry-focused qualification.", "universities": ["London Metropolitan University", "Middlesex University"]},
    {"title": "Accounting & Finance", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "London", "subject": "Finance", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Study financial accounting, management accounting, taxation and business finance for a rewarding career in finance.", "universities": ["London Metropolitan University", "University of East London"]},
    {"title": "Accounting & Finance", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Leeds", "subject": "Finance", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Study financial accounting, management accounting and business finance in Leeds.", "universities": ["Leeds Beckett University"]},
    {"title": "Criminal Justice & Criminology", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Manchester", "subject": "Law", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Explore crime, law enforcement, justice systems and rehabilitation in this fascinating degree programme.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "Civil & Structural Engineering", "level": "HND / BEng", "duration": "2–3 Years", "type": "uk", "city": "Birmingham", "subject": "Engineering", "intake": "September", "entry": "No formal qualifications required – Foundation available", "fee": "£9,250/year (Student Loan Available)", "description": "Develop skills in structural design, construction management and infrastructure engineering.", "universities": ["Birmingham City University", "Coventry University"]},
    {"title": "Media & Communications", "level": "BA (Hons)", "duration": "3 Years", "type": "uk", "city": "Manchester", "subject": "Media", "intake": "September", "entry": "No formal qualifications required", "fee": "£9,250/year (Student Loan Available)", "description": "Study journalism, digital media, film, PR and advertising with access to industry-standard facilities.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "Psychology", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "London", "subject": "Psychology", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Understand human behaviour, mental health, cognition and social psychology in this highly respected degree.", "universities": ["London Metropolitan University", "Middlesex University"]},
    {"title": "Social Work", "level": "BA (Hons)", "duration": "3 Years", "type": "uk", "city": "Manchester", "subject": "Social Sciences", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Train to support vulnerable individuals and communities. Includes placements and professional registration pathways.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "Nursing (Adult)", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "London", "subject": "Health", "intake": "September / January", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available) + NHS Bursary", "description": "Train as a registered nurse with placements in NHS hospitals and care settings across London.", "universities": ["London Metropolitan University", "Middlesex University"]},
    {"title": "Digital Marketing", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "London", "subject": "Business", "intake": "September / January", "entry": "No formal qualifications required", "fee": "£9,250/year (Student Loan Available)", "description": "Master SEO, social media marketing, content strategy, data analytics and digital advertising.", "universities": ["University of East London", "London South Bank University"]},
    {"title": "Sports Science & Management", "level": "BSc (Hons)", "duration": "3 Years", "type": "uk", "city": "Leeds", "subject": "Sports", "intake": "September", "entry": "No formal qualifications required", "fee": "£9,250/year (Student Loan Available)", "description": "Combine sports science knowledge with business and management skills for a career in the sports industry.", "universities": ["Leeds Beckett University"]},
    {"title": "Education Studies", "level": "BA (Hons)", "duration": "3 Years", "type": "uk", "city": "Birmingham", "subject": "Education", "intake": "September", "entry": "No formal qualifications required – Access to HE pathway available", "fee": "£9,250/year (Student Loan Available)", "description": "Explore educational policy, child development, teaching theory and social inclusion.", "universities": ["Birmingham City University", "University of Wolverhampton"]},
    {"title": "MBA (Master of Business Administration)", "level": "Master's", "duration": "1 Year", "type": "international", "city": "London", "subject": "Business", "intake": "September / January", "entry": "Bachelor's degree (any discipline) + 2 years work experience", "fee": "£12,000–£18,000/year", "description": "A prestigious UK MBA. Develop leadership, strategic management and global business skills.", "universities": ["London Metropolitan University", "Coventry University"]},
    {"title": "MSc Computer Science", "level": "Master's", "duration": "1 Year", "type": "international", "city": "Manchester", "subject": "Computing", "intake": "September", "entry": "Bachelor's degree in Computing or related field", "fee": "£14,000–£20,000/year", "description": "Advanced study in algorithms, AI, machine learning and software engineering. IELTS 6.0+ required.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
    {"title": "MSc Data Science & Analytics", "level": "Master's", "duration": "1 Year", "type": "international", "city": "London", "subject": "Computing", "intake": "September", "entry": "Bachelor's degree in a quantitative subject", "fee": "£16,000–£22,000/year", "description": "Specialise in big data, machine learning, statistical analysis and business intelligence. IELTS 6.5+ required.", "universities": ["Coventry University", "Middlesex University"]},
    {"title": "MSc Healthcare Management", "level": "Master's", "duration": "1 Year", "type": "international", "city": "London", "subject": "Health", "intake": "September", "entry": "Bachelor's in healthcare or management, or relevant experience", "fee": "£12,000–£16,000/year", "description": "Develop management and leadership skills specifically for the healthcare sector. IELTS 6.0+ required.", "universities": ["London Metropolitan University", "Middlesex University"]},
    {"title": "BEng Civil & Structural Engineering", "level": "Bachelor's", "duration": "3 Years", "type": "international", "city": "Birmingham", "subject": "Engineering", "intake": "September", "entry": "A-levels or equivalent in Maths and Physics", "fee": "£13,000–£16,000/year", "description": "A fully accredited engineering degree with industry placements and state-of-the-art facilities. IELTS 6.0+ required.", "universities": ["Birmingham City University", "Coventry University"]},
    {"title": "LLB Law", "level": "Bachelor's", "duration": "3 Years", "type": "international", "city": "London", "subject": "Law", "intake": "September", "entry": "A-levels or equivalent qualifications", "fee": "£13,000–£17,000/year", "description": "A qualifying law degree with options to specialise in commercial, criminal or human rights law. IELTS 6.5+ required.", "universities": ["London Metropolitan University", "Middlesex University"]},
    {"title": "BSc Nursing (International)", "level": "Bachelor's", "duration": "3 Years", "type": "international", "city": "London", "subject": "Health", "intake": "September / January", "entry": "High school qualifications + IELTS 7.0+", "fee": "£14,000–£16,000/year", "description": "Train as a registered nurse in the UK's world-class NHS system. Clinical placements included.", "universities": ["London Metropolitan University", "University of East London"]},
    {"title": "MSc Digital Marketing", "level": "Master's", "duration": "1 Year", "type": "international", "city": "London", "subject": "Business", "intake": "September / January", "entry": "Bachelor's degree in any subject", "fee": "£12,000–£15,000/year", "description": "Master digital strategy, SEO, social media marketing, analytics and e-commerce. IELTS 6.0+ required.", "universities": ["Coventry University", "University of East London"]},
    {"title": "MSc International Business", "level": "Master's", "duration": "1 Year", "type": "international", "city": "Manchester", "subject": "Business", "intake": "September / January", "entry": "Bachelor's degree in any discipline", "fee": "£13,000–£17,000/year", "description": "Develop skills in global business strategy, cross-cultural management and international trade. IELTS 6.0+ required.", "universities": ["University of Salford", "Manchester Metropolitan University"]},
]

UNIVERSITIES_SEED = [
    {"name": "University of Salford", "location": "Manchester", "founded": "1967", "students": "20,000+"},
    {"name": "Manchester Metropolitan University", "location": "Manchester", "founded": "1970", "students": "38,000+"},
    {"name": "University of Bolton", "location": "Greater Manchester", "founded": "2005", "students": "8,000+"},
    {"name": "Coventry University", "location": "Coventry & London", "founded": "1843", "students": "30,000+"},
    {"name": "London Metropolitan University", "location": "London", "founded": "1848", "students": "14,000+"},
    {"name": "University of Wolverhampton", "location": "Wolverhampton & London", "founded": "1969", "students": "21,000+"},
    {"name": "University of East London", "location": "London", "founded": "1898", "students": "18,000+"},
    {"name": "Birmingham City University", "location": "Birmingham", "founded": "1971", "students": "24,000+"},
    {"name": "Leeds Beckett University", "location": "Leeds", "founded": "1992", "students": "26,000+"},
    {"name": "Staffordshire University", "location": "Staffordshire & London", "founded": "1914", "students": "15,000+"},
    {"name": "Middlesex University", "location": "London", "founded": "1973", "students": "19,000+"},
    {"name": "University of Bedfordshire", "location": "Luton & London", "founded": "2006", "students": "16,000+"},
    {"name": "University of Sunderland", "location": "Sunderland & London", "founded": "1901", "students": "18,000+"},
    {"name": "Teesside University", "location": "Middlesbrough & London", "founded": "1929", "students": "18,000+"},
    {"name": "Sheffield Hallam University", "location": "Sheffield", "founded": "1843", "students": "31,000+"},
    {"name": "University of Huddersfield", "location": "Huddersfield", "founded": "1841", "students": "19,000+"},
    {"name": "De Montfort University", "location": "Leicester", "founded": "1870", "students": "22,000+"},
    {"name": "University of Derby", "location": "Derby", "founded": "1851", "students": "14,000+"},
    {"name": "London South Bank University", "location": "London", "founded": "1892", "students": "17,000+"},
    {"name": "Anglia Ruskin University", "location": "Cambridge & London", "founded": "1858", "students": "37,000+"},
    {"name": "University of Greenwich", "location": "London", "founded": "1890", "students": "21,000+"},
    {"name": "Canterbury Christ Church University", "location": "Canterbury", "founded": "1962", "students": "15,000+"},
]

BLOG_POSTS_SEED = [
    {
        "title": "How to Start University Without A-Levels: Your Complete Guide",
        "slug": "start-university-without-a-levels",
        "excerpt": "Many students believe university is out of reach without A-levels. Discover how Universal Consultancy helps students gain entry through alternative pathways.",
        "content": "<h2>You Don't Need A-Levels to Go to University</h2><p>The traditional route to university involves A-levels, but this isn't the only pathway available. At Universal Consultancy, we specialise in helping students access higher education through alternative routes, and we've helped over 2,500 students do exactly that.</p><h2>Alternative Entry Routes</h2><h3>Access to Higher Education (Access to HE)</h3><p>Access to HE courses are specifically designed for adults (19+) who want to enter higher education but don't have traditional qualifications. These one-year intensive courses cover the skills and knowledge you need and are accepted by universities across the UK.</p><h3>HNC/HND Qualifications</h3><p>Higher National Certificates (HNC) and Higher National Diplomas (HND) are vocational qualifications equivalent to the first and second year of a degree respectively. Many universities accept HND graduates directly into the final year of a degree programme.</p><h3>Foundation Year</h3><p>A foundation year is an extra year at the beginning of a degree programme, designed to bring students up to the required level. Most universities offer these for students without the usual entry requirements.</p><h2>How Universal Consultancy Helps</h2><p>Our expert team will assess your current qualifications, recommend the best pathway, guide you through the application process, support your UCAS application and personal statement, and secure an unconditional offer where possible.</p><h2>Start Your Journey Today</h2><p>Don't let the lack of traditional qualifications hold you back. Contact us today for a free consultation and find out which university pathway is right for you.</p>",
        "author": "Universal Consultancy Team",
        "category": "Education Tips",
        "image_url": "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
        "tags": ["university", "no qualifications", "access to HE", "entry routes"],
        "read_time": "5 min read",
        "published": True,
    },
    {
        "title": "Student Finance 2024: Up to £24,000 Available – Here's How",
        "slug": "student-finance-guide-2024",
        "excerpt": "Did you know you could access up to £24,000 in student loans and grants? Our guide explains everything about student finance in the UK.",
        "content": "<h2>Understanding UK Student Finance</h2><p>One of the biggest concerns for prospective students is how to fund their university education. The good news is that the UK government offers generous student finance packages that can cover both tuition fees and living costs.</p><h2>What's Available</h2><h3>Tuition Fee Loan</h3><p>Up to £9,250 per year to cover your tuition fees. This is paid directly to your university.</p><h3>Maintenance Loan</h3><p>Up to £14,000+ per year to help with living costs such as accommodation, food, and travel. The exact amount depends on your household income and where you study.</p><h2>Who Can Apply?</h2><p>To access student finance, you generally need to be a UK home student, be enrolled on a qualifying course at an approved university, meet the residency requirements, and not have previously studied at degree level.</p><h2>Repayment</h2><p>Student loans don't work like regular loans. You only start repaying once you earn over £27,295 per year. Repayments are 9% of income above this threshold. Any remaining balance is written off after 30 years.</p><h2>How We Help</h2><p>Our student finance advisers will guide you through the entire process, from checking your eligibility to completing your application. We ensure you receive every penny you're entitled to.</p>",
        "author": "Finance Team",
        "category": "Finance",
        "image_url": "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=800&q=80",
        "tags": ["student finance", "student loans", "grants", "funding"],
        "read_time": "7 min read",
        "published": True,
    },
    {
        "title": "UK Student Visa Guide 2024: Everything International Students Need to Know",
        "slug": "uk-student-visa-guide-2024",
        "excerpt": "Applying for a UK Student visa can seem daunting. Our expert visa team shares everything you need to know for a successful application.",
        "content": "<h2>The UK Student Visa</h2><p>To study in the UK, most international students need a Student visa. Universal Consultancy's Visa Xpress team has one of the highest success rates in the industry.</p><h2>Key Requirements</h2><h3>1. Confirmation of Acceptance for Studies (CAS)</h3><p>Your university will issue a CAS number once you have an unconditional offer. This is essential for your visa application.</p><h3>2. English Language Requirements</h3><p>You'll need IELTS Academic: usually 6.0-7.0 depending on course, or TOEFL, PTE or equivalent.</p><h3>3. Financial Evidence</h3><p>You must show you have enough money to pay course fees and support yourself during your studies (approximately £1,334/month in London).</p><h2>The Application Process</h2><p>1. Receive unconditional offer from university. 2. Collect your CAS. 3. Gather all required documents. 4. Complete the online application. 5. Pay the visa fee. 6. Attend a biometric appointment. 7. Wait for decision (typically 3 weeks).</p><h2>Our Visa Xpress Service</h2><p>We prepare your entire visa application, review all documents, prepare you for credibility interviews, and provide support throughout the process.</p>",
        "author": "Visa Xpress Team",
        "category": "Visa Guide",
        "image_url": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
        "tags": ["student visa", "international students", "UK visa", "immigration"],
        "read_time": "8 min read",
        "published": True,
    },
    {
        "title": "Why Manchester Is the Best Student City in the UK",
        "slug": "manchester-best-student-city",
        "excerpt": "Manchester has been named one of the best student cities in the world. Discover what makes this vibrant northern city perfect for university life.",
        "content": "<h2>Manchester: A World-Class Student City</h2><p>Manchester is consistently ranked among the top student cities in the world, and it's easy to see why. With over 100,000 students, it has one of the largest student populations in Europe.</p><h2>Top Universities</h2><p>Manchester is home to several excellent universities including the University of Salford and Manchester Metropolitan University, both of which Universal Consultancy partners with.</p><h2>Affordable Living</h2><p>Compared to London, Manchester offers significantly more affordable living costs: Average rent £500–£700/month, monthly food costs £150–£200, and excellent tram and bus networks.</p><h2>Vibrant Culture</h2><p>Manchester has a rich cultural heritage – birthplace of the Industrial Revolution and home to world-famous music, football, and arts scenes.</p><h2>Career Opportunities</h2><p>Manchester has a thriving economy with major employers in technology, finance, healthcare, media and creative industries.</p>",
        "author": "Student Life Team",
        "category": "Student Life",
        "image_url": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        "tags": ["Manchester", "student life", "student city", "UK"],
        "read_time": "6 min read",
        "published": True,
    },
    {
        "title": "Top 10 Career-Boosting Courses to Study in the UK in 2024",
        "slug": "top-career-boosting-courses-2024",
        "excerpt": "Choosing the right course can transform your career prospects. Our expert advisers reveal the top courses that lead to excellent employment outcomes.",
        "content": "<h2>Choose a Course That Leads to a Career</h2><p>At Universal Consultancy, we don't just help you get into university – we help you choose a course that will set you up for long-term career success.</p><h2>Top 10 Career-Boosting Courses</h2><h3>1. Nursing (BSc)</h3><p>With the NHS constantly recruiting, nursing graduates have near-100% employment rates. Starting salary: £27,000+</p><h3>2. Computer Science</h3><p>Technology continues to dominate the jobs market. Starting salary: £30,000+</p><h3>3. Business Management</h3><p>A versatile degree opening doors across all industries. Starting salary: £24,000+</p><h3>4. Accounting & Finance</h3><p>Finance professionals are always in demand. Starting salary: £25,000+</p><h3>5. Social Work</h3><p>Social workers are desperately needed across the UK. Starting salary: £28,000+</p><h3>6. Digital Marketing</h3><p>As businesses shift online, digital marketers have become essential. Starting salary: £24,000+</p><h3>7. Data Science</h3><p>Data scientists are among the highest-paid professionals in the UK. Starting salary: £40,000+</p><h3>8. Law (LLB)</h3><p>A prestigious degree leading to solicitor or barrister careers. Starting salary: £28,000+</p><h3>9. Engineering</h3><p>Engineers are needed across construction, energy and technology sectors. Starting salary: £28,000+</p><h3>10. Health and Social Care</h3><p>A growing sector with diverse career pathways. Starting salary: £22,000+</p>",
        "author": "Career Advice Team",
        "category": "Career Advice",
        "image_url": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
        "tags": ["courses", "career", "employment", "graduate jobs"],
        "read_time": "7 min read",
        "published": True,
    },
    {
        "title": "Writing a Winning Personal Statement: Expert Tips from Our Advisers",
        "slug": "winning-personal-statement-tips",
        "excerpt": "Your personal statement is one of the most important parts of your UCAS application. Our expert advisers share their top tips for making yours stand out.",
        "content": "<h2>Why Your Personal Statement Matters</h2><p>Your personal statement is your opportunity to tell universities who you are, why you want to study your chosen subject, and why they should offer you a place.</p><h2>The Structure</h2><h3>1. Introduction (15%)</h3><p>Start with a compelling opening that immediately explains your motivation. Avoid clichés.</p><h3>2. Academic Interest (40%)</h3><p>Reference specific topics, books, articles or podcasts related to your subject. Show critical thinking.</p><h3>3. Work Experience & Activities (30%)</h3><p>Link your experiences to your academic interests. Include work experience, volunteering and leadership roles.</p><h3>4. Future Goals (15%)</h3><p>Briefly explain how the course fits your future plans. Be specific but not too narrow.</p><h2>Common Mistakes to Avoid</h2><p>Don't list activities without explaining what you learned. Don't use AI to write it – universities can detect it. Don't exceed the 4,000 character limit.</p><h2>How We Help</h2><p>Our personal statement advisers work with you one-on-one to craft a compelling, authentic statement that showcases your strengths.</p>",
        "author": "Applications Team",
        "category": "Application Tips",
        "image_url": "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&q=80",
        "tags": ["personal statement", "UCAS", "application", "tips"],
        "read_time": "6 min read",
        "published": True,
    },
]

TESTIMONIALS_SEED = [
    {"name": "Ahmed Hassan", "course": "BSc Business Management", "university": "University of Salford", "country": "Bangladesh", "flag": "BD", "rating": 5, "text": "I came to Universal Consultancy with no formal qualifications and wasn't sure if university was even an option for me. The team was incredible – they found me an Access to HE pathway and then secured my place at the University of Salford. I'm now in my second year and loving every moment!", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"},
    {"name": "Priya Patel", "course": "HND Health & Social Care", "university": "University of Bolton", "country": "India", "flag": "IN", "rating": 5, "text": "After 10 years away from education, I was nervous about returning. The team at Universal Consultancy guided me through every step – from choosing the right course to applying for student finance. The service was completely free and the support was outstanding.", "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"},
    {"name": "Mohammed Ali", "course": "BSc Computing & IT", "university": "Manchester Metropolitan University", "country": "Pakistan", "flag": "PK", "rating": 5, "text": "Universal Consultancy helped me navigate the entire visa process and got me into my dream university. Their Visa Xpress team prepared me thoroughly for the credibility interview and I received my visa within 3 weeks. Couldn't be happier!", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"},
    {"name": "Fatima Begum", "course": "BSc Psychology", "university": "London Metropolitan University", "country": "Bangladesh", "flag": "BD", "rating": 5, "text": "I didn't know where to start when I decided to go to university. Universal Consultancy helped me with everything – choosing my course, writing my personal statement, applying for student finance, and even finding accommodation in London. The 100% free service is a game-changer.", "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"},
    {"name": "Raj Kumar", "course": "BEng Civil Engineering", "university": "Birmingham City University", "country": "India", "flag": "IN", "rating": 5, "text": "The team at Universal Consultancy spoke Hindi which made communication so much easier. They arranged everything from my CAS letter to my accommodation, and even picked me up from the airport! Truly end-to-end support.", "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80"},
    {"name": "Sarah Thompson", "course": "BA Social Work", "university": "University of Salford", "country": "United Kingdom", "flag": "GB", "rating": 5, "text": "As a single parent returning to education, I had so many concerns. The team understood my situation, helped me get my student finance sorted, and found me a university that fitted around my family commitments. I start my degree this September and I'm so excited!", "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=80"},
]


@app.on_event("startup")
async def seed_data():
    try:
        if db.courses.count_documents({}) == 0:
            for course in COURSES_SEED:
                course["created_at"] = datetime.utcnow()
            db.courses.insert_many([c.copy() for c in COURSES_SEED])
            print(f"Seeded {len(COURSES_SEED)} courses")

        if db.universities.count_documents({}) == 0:
            for uni in UNIVERSITIES_SEED:
                uni["created_at"] = datetime.utcnow()
            db.universities.insert_many([u.copy() for u in UNIVERSITIES_SEED])
            print(f"Seeded {len(UNIVERSITIES_SEED)} universities")

        if db.blog_posts.count_documents({}) == 0:
            db.blog_posts.insert_many([p.copy() for p in BLOG_POSTS_SEED])
            print(f"Seeded {len(BLOG_POSTS_SEED)} blog posts")
        else:
            # Ensure the Education Tips post has a valid, unique image
            db.blog_posts.update_one(
                {"slug": "start-university-without-a-levels"},
                {"$set": {"image_url": "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80"}}
            )

        if db.testimonials.count_documents({}) == 0:
            db.testimonials.insert_many([t.copy() for t in TESTIMONIALS_SEED])
            print(f"Seeded {len(TESTIMONIALS_SEED)} testimonials")
    except Exception as e:
        print(f"Seeding error: {e}")


@app.get("/api/health")
async def health():
    return {"status": "ok", "message": "Universal Consultancy API is running"}


@app.get("/api/blog")
async def get_blog_posts(
    page: int = Query(1, ge=1),
    limit: int = Query(9, ge=1, le=50),
    category: Optional[str] = None,
    search: Optional[str] = None,
):
    try:
        query = {"published": True}
        if category and category != "All":
            query["category"] = category
        if search:
            query["$or"] = [
                {"title": {"$regex": search, "$options": "i"}},
                {"excerpt": {"$regex": search, "$options": "i"}},
            ]
        total = db.blog_posts.count_documents(query)
        posts = list(
            db.blog_posts.find(query, {"content": 0})
            .sort("created_at", DESCENDING)
            .skip((page - 1) * limit)
            .limit(limit)
        )
        return {
            "posts": [serialize_doc(p) for p in posts],
            "total": total,
            "page": page,
            "pages": max(1, (total + limit - 1) // limit),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/blog/{slug}")
async def get_blog_post(slug: str):
    try:
        post = db.blog_posts.find_one({"slug": slug, "published": True})
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")
        return serialize_doc(post)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/blog")
async def create_blog_post(post: BlogPostCreate):
    try:
        if post.admin_key != ADMIN_KEY:
            raise HTTPException(status_code=403, detail="Invalid admin key")
        slug = generate_slug(post.title)
        existing = db.blog_posts.find_one({"slug": slug})
        if existing:
            slug = f"{slug}-{int(datetime.utcnow().timestamp())}"
        word_count = len(post.content.split())
        doc = {
            "title": post.title,
            "slug": slug,
            "excerpt": post.excerpt,
            "content": post.content,
            "author": post.author,
            "category": post.category,
            "image_url": post.image_url,
            "tags": post.tags,
            "published": True,
            "created_at": datetime.utcnow(),
            "read_time": f"{max(1, word_count // 200)} min read",
        }
        result = db.blog_posts.insert_one(doc)
        return {"success": True, "slug": slug, "id": str(result.inserted_id)}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/contact")
async def submit_contact(submission: ContactSubmission):
    try:
        doc = {
            "name": submission.name,
            "email": submission.email,
            "phone": submission.phone,
            "subject": submission.subject,
            "message": submission.message,
            "office": submission.office,
            "created_at": datetime.utcnow(),
            "status": "new",
        }
        db.contact_submissions.insert_one(doc)
        return {"success": True, "message": "Your enquiry has been received. We'll be in touch within 24 hours."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/courses")
async def get_courses(
    type: Optional[str] = None,
    subject: Optional[str] = None,
    city: Optional[str] = None,
    search: Optional[str] = None,
):
    try:
        query = {}
        if type:
            query["type"] = type
        if subject and subject != "All":
            query["subject"] = subject
        if city and city != "All":
            query["city"] = city
        if search:
            query["$or"] = [
                {"title": {"$regex": search, "$options": "i"}},
                {"subject": {"$regex": search, "$options": "i"}},
                {"city": {"$regex": search, "$options": "i"}},
            ]
        courses = list(db.courses.find(query, {"_id": 0, "created_at": 0}))
        return {"courses": courses, "total": len(courses)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/universities")
async def get_universities():
    try:
        unis = list(db.universities.find({}, {"_id": 0, "created_at": 0}))
        return {"universities": unis, "total": len(unis)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/testimonials")
async def get_testimonials():
    try:
        testimonials = list(db.testimonials.find({}, {"_id": 0}))
        return {"testimonials": testimonials}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/")
async def root():
    return {"message": "Universal Consultancy API", "status": "running"}
