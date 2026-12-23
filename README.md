# 🛒 IUW Supermarket — Smart Online Supermarket

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A vibrant, responsive, and interactive online supermarket web application built with pure **HTML, CSS, and JavaScript**. It dynamically generates **2,000 products** across multiple categories, complete with real-time filtering, a live-calculating shopping basket, automatic/custom discounts, loyalty bonus points, and a **printable official receipt**.

---

## 📸 Screenshots

| Hero & Categories | Product Grid |
| :---: | :---: |
| ![Hero Section](output/img1.png) | ![Product Grid](output/img2.png) |

| Filters & Sorting | Shopping Basket | Official Receipt |
| :---: | :---: | :---: |
| ![Filters](output/img3.png) | ![Cart Drawer](output/img4.png) | ![Receipt Modal](output/img5.png) |

---

## ✨ Key Features

- **2,000 Dynamic Products:** Automatically generates 2,000 grocery items across 6 categories (*Fruits & Veg, Dairy & Eggs, Bakery, Beverages, Snacks, Household*) from multiple brands with pagination ("Load More").
- **Smart Search, Filter & Sort:**
  - Instant search by product name or category.
  - Category sidebar filtering.
  - Max price range slider (`Rs. 100` – `Rs. 2,500`).
  - Sorting by Featured, Price (Low to High / High to Low), and Name (A to Z).
- **Interactive Shopping Basket (Slide-out Drawer):**
  - Live quantity controls (`+` / `-`) and real-time bill calculation.
  - **Free Delivery Progress Bar:** Automatically unlocks free delivery on orders of **Rs. 3,000** or more (otherwise Rs. 250).
  - **Auto & Custom Discounts:**
    - `5%` off for orders ≥ Rs. 1,500
    - `10%` off for orders ≥ Rs. 3,000
    - `15%` off for orders ≥ Rs. 5,000
    - Plus a **manual custom discount %** override input.
  - **Loyalty Bonus Points:** Earn `+1 pt` for every Rs. 100 spent.
- **Official Printable Receipt:**
  - Captures optional Customer Name & Customer ID (auto-generates `IUW-XXXX` IDs for walk-in customers).
  - Displays a timestamped itemized bill modal with a one-click **Print Bill** button (`window.print()`).
- **Modern UI & Offline Fallback:**
  - Smooth CSS animations, sticky glassmorphism navbar, toast notifications, and animated emoji fallbacks if external Unsplash images fail to load.

---

## 📂 Project Structure

```text
iuw-supermarket/
├── index.html          # Main HTML layout, navbar, hero, shop grid, cart drawer & receipt modal
├── styles.css          # Styling, responsive grids, gradients, animations & print media rules
├── app.js              # Product generator (2,000 items), filters, cart logic & receipt builder
├── README
