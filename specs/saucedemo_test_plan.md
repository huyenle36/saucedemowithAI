# Sauce Demo Store Test Plan

## Application Overview

The Sauce Demo Store (saucedemo.com) is a sample e-commerce application designed for testing practice. It includes multiple user types (standard, locked out, problem, performance glitch, error, and visual users), product listings, shopping cart functionality, and a complete checkout flow. The application tests authentication, product filtering/sorting, cart management, form validation, and order completion.

## Test Scenarios

### 1. Authentication & Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC_AUTH_001_Positive_Login_with_Valid_Credentials

**File:** `tests/auth/login-valid.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed with username and password fields
  2. Navigate to https://www.saucedemo.com/
    - expect: Username field is visible and editable
    - expect: Password field is visible and editable
    - expect: Login button is visible
  3. Enter valid username 'standard_user' in the username field
    - expect: Username 'standard_user' is displayed in the username field
  4. Enter valid password 'secret_sauce' in the password field
    - expect: Password field shows masked characters
  5. Click the Login button
    - expect: User is redirected to inventory.html page
    - expect: Products page loads successfully
    - expect: User is logged in as indicated by cart icon in header

#### 1.2. TC_AUTH_002_Negative_Login_with_Invalid_Credentials

**File:** `tests/auth/login-invalid.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Navigate to https://www.saucedemo.com/
    - expect: Login form is visible
  3. Enter invalid username 'invalid_user' in the username field
    - expect: Username is entered in the field
  4. Enter invalid password 'wrong_password' in the password field
    - expect: Password field shows masked characters
  5. Click the Login button
    - expect: User remains on login page
    - expect: Error message is displayed indicating authentication failure
    - expect: Username and password fields remain visible

#### 1.3. TC_AUTH_003_Negative_Login_with_Locked_Out_User

**File:** `tests/auth/login-locked-out.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Navigate to https://www.saucedemo.com/ and enter username 'locked_out_user'
    - expect: Username field contains 'locked_out_user'
  3. Enter password 'secret_sauce'
    - expect: Password is masked
  4. Click the Login button
    - expect: User remains on login page
    - expect: Error message displays indicating user account is locked
    - expect: User cannot access inventory page

#### 1.4. TC_AUTH_004_Empty_Credentials_Validation

**File:** `tests/auth/login-empty.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed with empty fields
  2. Navigate to https://www.saucedemo.com/ and click Login button without entering any credentials
    - expect: Error message appears indicating username is required
    - expect: User remains on login page

### 2. Product Listing & Navigation

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC_PRODUCTS_001_Positive_View_Products_List

**File:** `tests/products/view-products.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page
  2. Login with standard_user and secret_sauce
    - expect: Inventory page loads
    - expect: Products are displayed in grid format
  3. Verify all product items are visible on the page
    - expect: At least 6 products are displayed (Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test T-Shirt)
    - expect: Each product shows: image, name, description, price
    - expect: Add to cart button is visible for each product

#### 2.2. TC_PRODUCTS_002_Positive_Sort_Products_by_Name_AZ

**File:** `tests/products/sort-name-az.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page with products displayed
  2. Login and view inventory page
    - expect: Products are displayed
    - expect: Sort dropdown is visible showing 'Name (A to Z)'
  3. Click on the sort dropdown and select 'Name (A to Z)'
    - expect: Products are sorted alphabetically (A to Z) by name
    - expect: Sauce Labs Backpack appears before Test.allTheThings() T-Shirt

#### 2.3. TC_PRODUCTS_003_Positive_Sort_Products_by_Price_Low_High

**File:** `tests/products/sort-price-low-high.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page
  2. Login and click sort dropdown, select 'Price (low to high)'
    - expect: Products are sorted by price from lowest to highest
    - expect: Sauce Labs Onesie ($7.99) appears first
    - expect: Sauce Labs Fleece Jacket ($49.99) appears last

#### 2.4. TC_PRODUCTS_004_Positive_View_Product_Details

**File:** `tests/products/product-details.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page
  2. Login and click on a product name (e.g., 'Sauce Labs Backpack')
    - expect: Product detail page loads with full product information
    - expect: Product name, description, price, and large image are displayed

### 3. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC_CART_001_Positive_Add_Single_Item_to_Cart

**File:** `tests/cart/add-single-item.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page
    - expect: Cart icon shows 0 items
  2. Login and click 'Add to cart' button for Sauce Labs Backpack
    - expect: Product is added to cart
    - expect: Cart icon updates to show '1' item
    - expect: 'Add to cart' button changes to 'Remove' button for that item

#### 3.2. TC_CART_002_Positive_Add_Multiple_Items_to_Cart

**File:** `tests/cart/add-multiple-items.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in and on inventory page
  2. Login and click 'Add to cart' for Backpack, Bike Light, and Bolt T-Shirt
    - expect: All three items are added
    - expect: Cart icon shows '3' items

#### 3.3. TC_CART_003_Positive_View_Cart_Items

**File:** `tests/cart/view-cart.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in with items in cart
  2. Login, add an item to cart, and click the cart icon
    - expect: Cart page loads
    - expect: Added items are listed with quantity, name, description, and price
    - expect: QTY column shows correct quantities
    - expect: Continue Shopping and Checkout buttons are visible

#### 3.4. TC_CART_004_Positive_Remove_Item_from_Cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in with items in cart
  2. Login, add items to cart, open cart, and click 'Remove' button for one item
    - expect: Item is removed from cart
    - expect: Cart count updates
    - expect: Item no longer appears in cart list

#### 3.5. TC_CART_005_Positive_Empty_Cart_Continue_Shopping

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. -
    - expect: User is on cart page with items
  2. Click 'Continue Shopping' button
    - expect: User is redirected back to inventory page
    - expect: Products are displayed
    - expect: Cart count is maintained

### 4. Checkout & Order Completion

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC_CHECKOUT_001_Positive_Complete_Checkout_Flow

**File:** `tests/checkout/complete-checkout.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in with items in cart
  2. Login, add Backpack to cart, and open cart
    - expect: Cart displays the item with correct price $29.99
  3. Click 'Checkout' button
    - expect: Checkout step 1 page loads with title 'Checkout: Your Information'
    - expect: Three input fields are visible: First Name, Last Name, Zip/Postal Code
  4. Enter First Name: 'John', Last Name: 'Doe', Postal Code: '12345'
    - expect: All fields show entered values
  5. Click 'Continue' button
    - expect: Checkout step 2 page loads with title 'Checkout: Overview'
    - expect: Item details, payment information (SauceCard #31337), shipping info (Free Pony Express), and price totals are displayed
  6. Click 'Finish' button
    - expect: Order completion page loads with 'Thank you for your order!' message
    - expect: Pony Express icon is displayed
    - expect: Message indicates order will be dispatched

#### 4.2. TC_CHECKOUT_002_Negative_Missing_First_Name

**File:** `tests/checkout/missing-first-name.spec.ts`

**Steps:**
  1. -
    - expect: User is on checkout step 1 page
  2. Leave First Name empty and enter Last Name: 'Doe' and Postal Code: '12345'
    - expect: First Name field is empty
  3. Click 'Continue' button
    - expect: Error message is displayed indicating First Name is required
    - expect: User remains on checkout step 1 page

#### 4.3. TC_CHECKOUT_003_Negative_Missing_Last_Name

**File:** `tests/checkout/missing-last-name.spec.ts`

**Steps:**
  1. -
    - expect: User is on checkout step 1 page
  2. Enter First Name: 'John', leave Last Name empty, and enter Postal Code: '12345'
    - expect: Last Name field is empty
  3. Click 'Continue' button
    - expect: Error message is displayed indicating Last Name is required
    - expect: User remains on checkout step 1 page

#### 4.4. TC_CHECKOUT_004_Negative_Missing_Postal_Code

**File:** `tests/checkout/missing-postal-code.spec.ts`

**Steps:**
  1. -
    - expect: User is on checkout step 1 page
  2. Enter First Name: 'John', Last Name: 'Doe', and leave Postal Code empty
    - expect: Postal Code field is empty
  3. Click 'Continue' button
    - expect: Error message is displayed indicating Postal Code is required
    - expect: User remains on checkout step 1 page

#### 4.5. TC_CHECKOUT_005_Positive_Cancel_Checkout_Returns_to_Cart

**File:** `tests/checkout/cancel-checkout.spec.ts`

**Steps:**
  1. -
    - expect: User is on checkout step 1 page with items in cart
  2. Click 'Cancel' button
    - expect: User is redirected back to cart page
    - expect: Items in cart are preserved with correct quantities

#### 4.6. TC_CHECKOUT_006_Positive_Verify_Price_Calculation

**File:** `tests/checkout/verify-pricing.spec.ts`

**Steps:**
  1. -
    - expect: User is on checkout overview page (step 2)
  2. Verify price totals for item priced at $29.99
    - expect: Item total shows $29.99
    - expect: Tax is calculated and displayed ($2.40)
    - expect: Total price is correctly calculated ($32.39)

### 5. Special User Accounts

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC_SPECIAL_001_Positive_Problem_User_Login

**File:** `tests/special-users/problem-user.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Enter username 'problem_user' and password 'secret_sauce'
    - expect: Username field contains 'problem_user'
  3. Click Login button
    - expect: User is logged in
    - expect: Inventory page may display products with visual issues or glitches (this is intentional for testing)

#### 5.2. TC_SPECIAL_002_Positive_Performance_Glitch_User_Login

**File:** `tests/special-users/performance-user.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Enter username 'performance_glitch_user' and password 'secret_sauce'
    - expect: Login is successful
  3. Observe page load time and interactions
    - expect: Page loads but with intentional delays (this is intentional for performance testing)

#### 5.3. TC_SPECIAL_003_Positive_Error_User_Login

**File:** `tests/special-users/error-user.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Enter username 'error_user' and password 'secret_sauce'
    - expect: Login is successful
  3. Interact with the application
    - expect: Application may display error messages (this is intentional for error handling testing)

#### 5.4. TC_SPECIAL_004_Positive_Visual_User_Login

**File:** `tests/special-users/visual-user.spec.ts`

**Steps:**
  1. -
    - expect: Login page is displayed
  2. Enter username 'visual_user' and password 'secret_sauce'
    - expect: Login is successful
  3. Navigate through application pages and compare visual elements
    - expect: Application loads normally; useful for visual regression testing

### 6. Navigation & Menu

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC_NAV_001_Positive_Open_Menu

**File:** `tests/navigation/open-menu.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in on inventory page
  2. Click the 'Open Menu' button in the top left
    - expect: Navigation menu opens showing menu items

#### 6.2. TC_NAV_002_Positive_Logo_Click_Returns_to_Home

**File:** `tests/navigation/logo-home.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in on any page
  2. Click on the Swag Labs logo
    - expect: User is redirected to the inventory home page

#### 6.3. TC_NAV_003_Positive_Footer_Social_Links

**File:** `tests/navigation/footer-links.spec.ts`

**Steps:**
  1. -
    - expect: User is on any page with footer visible
  2. Click on Twitter link in footer
    - expect: Link opens Twitter in new tab or window
