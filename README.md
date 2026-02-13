# Product Store

This is a project for building a **product store** web application using modern front-end technologies. The application is built with **React**, **TypeScript**, **Tailwind CSS**, and **Redux Toolkit**. It uses **Vite** as a build tool for fast development and production builds.

![Alt Text](./assets/cart.png)
![Alt Text](./assets/cart-2.png)

## Installation

To get started with this project, follow these steps:

1. **Clone the repository** to your local machine:

   ```bash
   git clone <repository-url>
   cd product-store

2. Install dependencies using pnpm:

pnpm install


## Available Commands

Development: Starts the development server with Vite.

pnpm run dev


**Build**: Builds the project using TypeScript and Vite for production.

pnpm run build


**Lint**: Runs the ESLint code linter to check for any code issues.

pnpm run lint

**Preview**: Previews the production build locally.

pnpm run preview


## Technologies Used

**React**: A JavaScript library for building user interfaces.

**Redux Toolkit**: A set of tools for managing state in React applications.

**Tailwind CSS**: A utility-first CSS framework.

**ShadCN UI**: A component library built on top of Tailwind CSS for creating accessible UI components.

**Vite**: A fast, next-generation build tool for modern web apps.

**TypeScript**: A statically typed superset of JavaScript.


## Redux Toolkit

Redux Toolkit simplifies Redux development by providing a set of opinionated tools and best practices.

**Installing Redux Toolkit**

To install Redux Toolkit and React-Redux, run:

pnpm install @reduxjs/toolkit react-redux


## ShadCN UI

ShadCN UI
 is a component library built on top of Tailwind CSS, providing accessible and customizable UI components. It includes components like buttons, inputs, modals, and more.

**Installing ShadCN UI**

To install ShadCN UI, run the following command:

pnpm install shadcn


## Tailwind CSS

We use Tailwind CSS for styling the app. Tailwind allows us to quickly build responsive, flexible layouts with utility classes, ensuring a clean and maintainable codebase.

**Tailwind Setup**

Tailwind is automatically configured via the Vite plugin @tailwindcss/vite. No additional setup is needed beyond the initial installation.

You can customize your Tailwind configuration in tailwind.config.js.


## Additional Dependencies

**Axios**: A promise-based HTTP client for making API requests.

**React Router**: A library for handling routing in React applications.

**Lucide React**: A set of customizable icons for React.

**React-Redux**: Official React bindings for Redux.


## How it Works

**Product Listing & Filters:**

Products are displayed on the main page, with options to filter by price and category.

When a user selects a filter, the displayed products are updated accordingly.

**Adding Products to the Cart:**

When a user clicks Add to Cart on a product, the item is added to the Redux store.

The cart is updated with the product's information, including the name, price, quantity, and image.

**Viewing Cart & Bill:**

Users can view their cart by navigating to the Cart Page.

The cart page shows each item’s details (name, quantity, price) and the total price for each item.

Users can remove items from the cart, which updates the Redux state immediately.

**Proceeding to Checkout:**

The Checkout button on the Cart Page displays the order summary.

Upon clicking Proceed to Checkout, a success message is shown, the cart is cleared, and the user is redirected to the home page.


## Example of Usage

-> Go to the product listing page where all available products are displayed.

-> Use the price range filter to see products that match your budget.

-> Use the category filter to find specific types of products, like "Electronics" or "Clothing".

-> Select a product and click Add to Cart.

-> Go to the Cart Page to view your cart and the total bill.

-> If you're ready, click Proceed to Checkout to complete your purchase.

