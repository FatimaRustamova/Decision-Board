# Decision Board

A modern, responsive decision-making application that helps users organize their thoughts, manage available options, and make decisions easily. Users can choose an option manually or let the application select one randomly.

## 1. Project Overview

Decision Board is a web application designed to simplify the decision-making process. Users can create decisions, add different options, and select the most suitable one. The application provides a clean and intuitive interface, allowing users to manage multiple decisions and keep their data saved even after refreshing the page.

## 2. Technologies Used

The project was developed using the following technologies:

- **React** – Building reusable UI components and managing application state.
- **TypeScript** – Providing static typing and improving code reliability.
- **Vite** – Development environment and build tool.
- **Tailwind CSS** – Styling the application and creating a responsive layout.
- **Lucide React** – Providing icons for the user interface.
- **Local Storage API** – Persisting application data in the browser.

## 3. Main Features

- **Create Decisions:** Create decisions with a title and an optional description.
- **Manage Decisions:** View, switch between, and delete existing decisions.
- **Add Options:** Add multiple options to each decision.
- **Input Validation:** Prevent empty and duplicate decision titles and options.
- **Manual Selection:** Select an option manually.
- **Random Selection:** Randomly select one option using the application's selection algorithm.
- **Selection Management:** Prevent multiple selections and allow the selected option to be deleted.
- **Confirmation Modals:** Display confirmation dialogs before deleting decisions or options.
- **Data Persistence:** Save decisions and options in Local Storage.
- **Responsive Design:** Support desktop, tablet, and mobile screen sizes.

## 4. How to Run the Project

Follow these steps to run the application locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

**Step 1. Clone the repository**

git clone https://github.com/FatimaRustamova/Decision-Board.git

**Step 2. Navigate to the project directory**

cd decision-board

**Step 3. Install dependencies**

npm install

**Step 4. Start the development server**

npm run dev

Open the local URL displayed in the terminal to access the application.

## 5. Technical Decisions and Approaches

The following technical approaches were chosen during development:

**Component-Based Architecture**

The application is divided into smaller, reusable React components, such as Sidebar, Header, DecisionWorkspace, and modal components. This approach improves code organization, maintainability, and reusability.

**State Management with React Hooks**

The `useState` hook is used to manage application state, including decisions, selected options, modal visibility, and form inputs.

**Custom Local Storage Hook**

A reusable `useLocalStorage` custom hook was implemented to manage browser storage. It uses `useState` and `useRef` to synchronize React state with Local Storage without using `useEffect`.

**TypeScript Interfaces**

Interfaces are used to define the structure of decisions, options, and component props. This provides type safety and makes the code easier to maintain.

**Random Selection Algorithm**

The random selection feature uses `Math.random()` and `Math.floor()` to generate a random array index and select the corresponding option.

**Input Validation**

Decision titles and option values are validated to prevent empty inputs and duplicate entries. Case-insensitive comparison is used when checking duplicates.

**Reusable Confirmation Modal**

A single reusable `DeleteConfirmationModal` component handles both decision and option deletion through props and callback functions.

**Responsive UI**

Tailwind CSS responsive utility classes are used to adapt the interface to different screen sizes.
