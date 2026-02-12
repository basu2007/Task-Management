<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/16yP_ymYdXjg17xjoQ1EzMhLd5wZla9Lp

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`



******************API Creation ******************************
# Create root folder

mkdir TaskManagement && cd TaskManagement

# Create solution file

dotnet new sln -n TaskManagement

# Create projects

dotnet new classlib -n TaskManagement.Domain

dotnet new classlib -n TaskManagement.Application

dotnet new classlib -n TaskManagement.Infrastructure

dotnet new webapi -n TaskManagement.Api

# Add to solution

dotnet sln add TaskManagement.Domain

dotnet sln add TaskManagement.Application

dotnet sln add TaskManagement.Infrastructure

dotnet sln add TaskManagement.Api




# Application needs Domain

dotnet add TaskManagement.Application reference TaskManagement.Domain

# Infrastructure needs Application & Domain

dotnet add TaskManagement.Infrastructure reference TaskManagement.Application

# API needs Infrastructure & Application

dotnet add TaskManagement.Api reference TaskManagement.Infrastructure



After running these commands, copy the code from the "Source Files" tab into the newly created files in your IDE (VS Code or Visual Studio).


Frontend Integration
In your React project, update your environment variables to point to the deployed AWS App Runner URL.

VITE_API_BASE_URL=https://api.taskmanagement.aws-region.com/api

