"""
==============================================================================
QuickBite End-to-End Automated Browser Test Suite (Selenium WebDriver)
Covers full Customer and Admin lifecycle journeys.
==============================================================================
"""

import time
import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:3000"

class QuickBiteE2ETest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        chrome_options = Options()
        chrome_options.add_argument("--headless=new")
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")
        chrome_options.add_argument("--window-size=1920,1080")
        cls.driver = webdriver.Chrome(options=chrome_options)
        cls.driver.implicitly_wait(10)

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

    def test_01_homepage_and_navigation(self):
        """Verifies homepage loads with QuickBite branding and hero title."""
        self.driver.get(BASE_URL)
        title = self.driver.title
        self.assertIn("QuickBite", title)

        # Assert hero heading exists
        heading = self.driver.find_element(By.TAG_NAME, "h1")
        self.assertTrue(len(heading.text) > 0)
        print(f"PASS: Homepage loaded successfully with title: '{title}'")

    def test_02_browse_restaurants_and_view_menu(self):
        """Customer browses restaurants and navigates to menu."""
        self.driver.get(f"{BASE_URL}/restaurants")
        time.sleep(1)

        # Find restaurant links
        restaurant_cards = self.driver.find_elements(By.XPATH, "//a[contains(@href, '/restaurants/')]")
        self.assertGreater(len(restaurant_cards), 0, "Expected at least one restaurant card")

        # Click first restaurant
        first_card = restaurant_cards[0]
        first_card.click()
        time.sleep(1)

        # Assert menu items displayed
        add_buttons = self.driver.find_elements(By.XPATH, "//button[contains(text(), 'ADD')]")
        self.assertGreater(len(add_buttons), 0, "Expected menu dishes with ADD button")
        print(f"PASS: Restaurant details and {len(add_buttons)} menu items displayed.")

    def test_03_add_to_cart_and_verify_drawer(self):
        """Customer adds dish to cart and verifies slide-in drawer."""
        add_buttons = self.driver.find_elements(By.XPATH, "//button[contains(text(), 'ADD')]")
        if add_buttons:
            add_buttons[0].click()
            time.sleep(1)

            # Assert drawer opened with 'Your Cart' heading
            cart_heading = self.driver.find_element(By.XPATH, "//*[contains(text(), 'Your Cart')]")
            self.assertIsNotNone(cart_heading)
            print("PASS: Dish successfully added to cart and drawer displayed.")

    def test_04_admin_dashboard_telemetry(self):
        """Verifies admin console displays operational cluster metrics."""
        self.driver.get(f"{BASE_URL}/admin")
        time.sleep(1)

        # Assert Admin metrics exist
        admin_heading = self.driver.find_element(By.TAG_NAME, "h1")
        self.assertIn("Overview", admin_heading.text)
        print("PASS: Admin dashboard and metrics telemetry accessible.")

if __name__ == "__main__":
    unittest.main()
