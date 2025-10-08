# CodeCure
An Agentic AI System for Debugging Code and Review

## Introduction
CodeCure is an innovative AI-powered system designed to debug code and review documents. The project aims to leverage the power of Large Language Models (LLMs) and advanced parsing techniques to provide accurate and efficient debugging solutions.

## Project Objective
The primary objective of CodeCure is to parse documents and code, identify errors, and provide debugged code solutions. This is achieved by integrating multiple technologies, including PDF parsing, LLM models, and vector databases.

## Solution Proposed
Our proposed solution involves the following steps:

1. **PDF Parsing**: Parse PDF documents to extract relevant data and store it in a vectors database.
2. **Code Analysis**: Provide a code snippet to LLM models, such as GPT-4, to generate a description of the code and key points.
3. **Database Search**: Search the vector database to find threshold values and select the top K relevant PDF documents.
4. **Debugging**: Provide the selected PDF documents, code snippets, and descriptions to the LLM model for debugging and error identification.

## Workflow
The CodeCure workflow involves the following steps:
![Workflow Image](./source/frontend/public/workflow.PNG)
This image illustrates the different stages of the CodeCure workflow, from code analysis to debugging and deployment.

## Tech Stack Used
The CodeCure project utilizes the following technologies:

* **TurboRepo**: For monorepo management
* **Frontend**: Next.js for building the user interface
* **Backend**: Node.js for handling server-side logic
* **LLM Models**: GPT-4 for natural language processing and code analysis
* **PDF Parsing**: For extracting data from PDF documents
* **DB Parsing**: Pinecone for efficient vector database management
* **Docker**: For containerization and deployment
* **Kubernetes**: For orchestration and scaling
* **CI/CD**: GitHub pipeline for automated testing and deployment

## Docker
The CodeCure project uses Docker for containerization and deployment. To build the Docker image, run the following command:
```bash
docker build -t codecure .