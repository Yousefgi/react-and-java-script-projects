## 🛍️ **Fake Store Products Page**

This page will be a landing page that displays a list of products fetched from the **Fake Store API**. The data should be fetched using **TanStack Query (`useQuery`)**, and new products can be added using **`useMutation`**.

**API Link:**
👉 [https://fakestoreapi.com/](https://fakestoreapi.com/)

---

### **Feature list:**

1. **Display products list:**
   Fetch and display all products using the following endpoint:

   ```
   https://fakestoreapi.com/products
   ```

   Each product card should display:

   - Product image
   - Product title
   - Product price
   - Product category

2. **Product card layout:**
   Below is an example of how the product listing section should look (you can design it similarly):

   ![Product List Example](https://fakestoreapi.com/icons/logo.png)
   _(You can replace this with your own mockup or simple card layout — e.g., a grid of product images, title, price, and category.)_

   Cards should be displayed in a grid layout (2–4 per row depending on screen size).
   When hovering over a product card, apply a small scale or shadow animation.

3. **Loading and error states:**

   - While data is being fetched, display a loader or skeleton placeholder.
   - If the API fails, display a user-friendly error message and a retry button.

4. **Add new product (useMutation):**

   - Below the product list, create a small “Add New Product” section or modal with the following input fields:

     - `title` (text)
     - `price` (number)
     - `description` (text area)
     - `category` (select or text)
     - `image` (URL string)

   - Add a button labeled **“Add Product”**.
   - When clicked, the form data should be sent as a **POST** request using `useMutation` to:

     ```
     https://fakestoreapi.com/products
     ```

     Example payload:

     ```json
     {
       "title": "New Test Product",
       "price": 19.99,
       "description": "A cool item",
       "image": "https://i.pravatar.cc",
       "category": "electronics"
     }
     ```

   - Upon success, show a short success message (e.g. “✅ Product added successfully!”)
   - Use `queryClient.invalidateQueries(['products'])` to automatically refresh the product list after a successful mutation.

5. **Refresh button:**
   Add a small “🔄 Refresh” button above the grid that triggers a refetch of all products using TanStack Query’s `refetch` method.

6. **Responsive design:**
   Ensure the page looks good on mobile and desktop.

   - Cards should stack vertically on small screens.
   - The form and button should remain readable and accessible on all devices.

---

### **EXTRA Features (optional):**

If you complete the main requirements and want to go further:

1. Add a delete button (`🗑️`) on each card that uses `useMutation` with a `DELETE` request to:

   ```
   https://fakestoreapi.com/products/{id}
   ```

   On success, remove the deleted product from the list.

2. Add a category filter dropdown (e.g. “electronics”, “jewelery”, “men’s clothing”, “women’s clothing”) that fetches products by category:

   ```
   https://fakestoreapi.com/products/category/{category}
   ```

---

### **Acceptance Criteria:**

1. Use the following public API: [https://fakestoreapi.com/](https://fakestoreapi.com/)
2. Use **TanStack Query** for both `useQuery` and `useMutation` functionality.
3. The page should be responsive — use grid or flex layouts.
4. Show proper **loading**, **error**, and **success** states.
5. The “Add Product” form should contain all required fields and properly validate input.
6. After adding a product, the list should **auto-refresh** to include the new item.
7. Use a clean, minimal UI (basic CSS or Tailwind).
8. Handle invalid image URLs gracefully (show a placeholder image if needed).

---

### **Note:**

⚠️ The Fake Store API is a mock API — **it does not persist your changes**.
Your POST/PUT/DELETE requests will appear successful and return a JSON response, but the data won’t actually be saved on the server.
This is intentional — the goal is to **practice the logic** of API interaction and TanStack Query usage.

---

Would you like me to include a **sample mockup image (grid layout of 6 product cards with add-product form)** so you can attach it with the task brief? I can generate a realistic one that matches this description.
