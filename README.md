# React Native MVVM Clean Architecture

A **React Native** mobile application starter project implementing **Clean Architecture** with the **MVVM (Model-View-ViewModel)** pattern.

---

## Project Overview

This project is built using React Native and follows a modular, scalable architecture to improve maintainability, testability, and separation of concerns.

- **Clean Architecture:** Layers separate concerns into `data`, `domain`, and `presentation`.
- **MVVM Pattern:** Presentation logic is managed through `ViewModels` that connect Views (`Screens`) with domain/business logic.
- **TypeScript:** Typed codebase for better developer experience and fewer runtime errors.
- **Dependency Injection:** Shared services and repositories are injected via a factory to promote loose coupling.

---

## Current Features

- Authentication: **Login**, **Logout** and **Session**.
- View **Profile**.
- Supports multiple backend data sources:
  - **Firebase**
  - **REST API**
- Switch seamlessly between Local, Firebase or REST API implementations using dependency injection and repository factories.

---

## Inspiration

This project architecture is inspired by the principles described in the book:

**Clean Architecture: A Craftsman's Guide to Software Structure and Design**  
by Robert C. Martin (Uncle Bob)  

---

## Architecture Layers

### 1. Data Layer (`/data`)

- Handles data sources, DTOs (Data Transfer Objects), mappers, and repository implementations.
- Interacts with external systems such as REST APIs, Firebase, or local storage.
- Transforms data formats between external and domain models.

### 2. Domain Layer (`/domain`)

- Contains core business models like `UserModel`.
- Defines abstract repository interfaces.
- Hosts **Use Cases** (application/business rules) that orchestrate domain logic — currently a placeholder and should be fully implemented to encapsulate business workflows.

### 3. Presentation Layer (`/presentations`)

- Houses UI components including screens, styles, and ViewModels.
- ViewModels manage UI state and serve as an intermediary between Views and domain logic.
- Organized by feature modules (auth, map, notifications, products, profile, root, splash).

### 4. Shared (`/shared`)

- Contains app-wide configurations (app, Firebase, data sources).
- Provides dependency injection support (`RepositoryFactory`).
- Includes enums, helpers, hooks, and TypeScript types for reuse.

---

## MVVM Architecture Diagram

Below is a diagram illustrating the MVVM pattern adapted in this project:

![MVVM Architecture Diagram](https://miro.medium.com/v2/resize:fit:1400/1*UDzzNYwInvHg25V_OtWejg.jpeg)

---

## Room for Improvement

- **Use Cases Implementation:** Currently missing or minimal. Complete implementation of use cases will better encapsulate business rules and app logic.
- **Unit Testing:** Adding comprehensive tests for ViewModels, Use Cases, and Repositories would improve code quality and reliability.

---


Feel free to contribute or suggest enhancements!

