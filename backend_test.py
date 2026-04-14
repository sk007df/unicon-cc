#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

class UniversalConsultancyAPITester:
    def __init__(self, base_url="https://build-pro-48.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}" if endpoint else f"{self.base_url}/api"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ PASSED - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, dict):
                        if 'total' in response_data:
                            print(f"   📊 Total items: {response_data['total']}")
                        if 'courses' in response_data:
                            print(f"   📚 Courses found: {len(response_data['courses'])}")
                        if 'universities' in response_data:
                            print(f"   🏫 Universities found: {len(response_data['universities'])}")
                        if 'testimonials' in response_data:
                            print(f"   💬 Testimonials found: {len(response_data['testimonials'])}")
                        if 'posts' in response_data:
                            print(f"   📝 Blog posts found: {len(response_data['posts'])}")
                except:
                    pass
            else:
                self.failed_tests.append({
                    'name': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'url': url,
                    'response': response.text[:200] if response.text else 'No response'
                })
                print(f"❌ FAILED - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")

            return success, response.json() if response.text else {}

        except requests.exceptions.Timeout:
            self.failed_tests.append({
                'name': name,
                'expected': expected_status,
                'actual': 'TIMEOUT',
                'url': url,
                'response': 'Request timed out after 10 seconds'
            })
            print(f"❌ FAILED - Request timed out")
            return False, {}
        except requests.exceptions.ConnectionError:
            self.failed_tests.append({
                'name': name,
                'expected': expected_status,
                'actual': 'CONNECTION_ERROR',
                'url': url,
                'response': 'Could not connect to server'
            })
            print(f"❌ FAILED - Connection error")
            return False, {}
        except Exception as e:
            self.failed_tests.append({
                'name': name,
                'expected': expected_status,
                'actual': 'ERROR',
                'url': url,
                'response': str(e)
            })
            print(f"❌ FAILED - Error: {str(e)}")
            return False, {}

    def test_health_endpoint(self):
        """Test API health endpoint"""
        return self.run_test("Health Check", "GET", "health", 200)

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("Root Endpoint", "GET", "", 200)

    def test_universities_endpoint(self):
        """Test universities endpoint"""
        return self.run_test("Universities List", "GET", "universities", 200)

    def test_courses_endpoint_uk(self):
        """Test courses endpoint for UK students"""
        return self.run_test("UK Courses", "GET", "courses", 200, params={"type": "uk"})

    def test_courses_endpoint_international(self):
        """Test courses endpoint for international students"""
        return self.run_test("International Courses", "GET", "courses", 200, params={"type": "international"})

    def test_courses_with_filters(self):
        """Test courses endpoint with filters"""
        success1, _ = self.run_test("Courses - Business Filter", "GET", "courses", 200, params={"type": "uk", "subject": "Business"})
        success2, _ = self.run_test("Courses - Manchester Filter", "GET", "courses", 200, params={"type": "uk", "city": "Manchester"})
        success3, _ = self.run_test("Courses - Search Filter", "GET", "courses", 200, params={"search": "business"})
        return success1 and success2 and success3

    def test_testimonials_endpoint(self):
        """Test testimonials endpoint"""
        return self.run_test("Testimonials", "GET", "testimonials", 200)

    def test_blog_endpoint(self):
        """Test blog posts endpoint"""
        return self.run_test("Blog Posts", "GET", "blog", 200)

    def test_blog_with_filters(self):
        """Test blog endpoint with filters"""
        success1, _ = self.run_test("Blog - Category Filter", "GET", "blog", 200, params={"category": "Education Tips"})
        success2, _ = self.run_test("Blog - Search Filter", "GET", "blog", 200, params={"search": "university"})
        success3, _ = self.run_test("Blog - Pagination", "GET", "blog", 200, params={"page": 1, "limit": 3})
        return success1 and success2 and success3

    def test_blog_post_detail(self):
        """Test individual blog post endpoint"""
        return self.run_test("Blog Post Detail", "GET", "blog/start-university-without-a-levels", 200)

    def test_contact_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "+44 123 456 7890",
            "subject": "API Test Enquiry",
            "message": "This is a test message from the API testing suite.",
            "office": "Manchester"
        }
        return self.run_test("Contact Form Submission", "POST", "contact", 200, data=contact_data)

    def test_invalid_endpoints(self):
        """Test invalid endpoints return 404"""
        success1, _ = self.run_test("Invalid Blog Post", "GET", "blog/non-existent-post", 404)
        success2, _ = self.run_test("Invalid Endpoint", "GET", "invalid-endpoint", 404)
        return success1 and success2

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Universal Consultancy API Tests")
        print("=" * 60)

        # Core API tests
        self.test_health_endpoint()
        self.test_root_endpoint()
        
        # Data endpoints
        self.test_universities_endpoint()
        self.test_courses_endpoint_uk()
        self.test_courses_endpoint_international()
        self.test_courses_with_filters()
        self.test_testimonials_endpoint()
        
        # Blog endpoints
        self.test_blog_endpoint()
        self.test_blog_with_filters()
        self.test_blog_post_detail()
        
        # Form submission
        self.test_contact_submission()
        
        # Error handling
        self.test_invalid_endpoints()

        # Print results
        print("\n" + "=" * 60)
        print("📊 TEST RESULTS")
        print("=" * 60)
        print(f"Tests run: {self.tests_run}")
        print(f"Tests passed: {self.tests_passed}")
        print(f"Tests failed: {len(self.failed_tests)}")
        print(f"Success rate: {(self.tests_passed/self.tests_run)*100:.1f}%")

        if self.failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in self.failed_tests:
                print(f"  • {test['name']}: Expected {test['expected']}, got {test['actual']}")
                print(f"    URL: {test['url']}")
                print(f"    Response: {test['response']}")
                print()

        return self.tests_passed == self.tests_run

def main():
    """Main test runner"""
    tester = UniversalConsultancyAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed!")
        return 0
    else:
        print("💥 Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())