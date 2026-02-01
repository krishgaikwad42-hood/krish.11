# Civic Ward Portal - "My Ward, My Pride"

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkrishgaikwad42-hood%2Fkrish.11&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?hide_repo_select=true&ref=master&repo=krishgaikwad42-hood/krish.11)

### 🔗 [Click Here for Live Demo](https://5643440080e7c569-206-84-234-47.serveousercontent.com) (Temporary)

A digital initiative to connect citizens with their local ward representatives for a better, cleaner, and safer community.

## Features

### For Citizens

- **Complaint Registration**: Easy submission with location and photo evidence.
- **Real-time Tracking**: Monitor the status of complaints from pending to resolution.
- **Dashboard**: View personal history and ward statistics.
- **Nagarsevak Profile**: Connect with elected representatives.

### For Authorities

- **Action Center**: Official dashboard to view assigned complaints.
- **Workflow Management**: Update status, add remarks, and upload resolution proof.

### For Admin

- **System Overview**: Monitor platform usage and department performance.
- **User & Department Management**: Configure roles and SLAs.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS v4, Shadcn UI
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase Project

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/civic-ward-portal.git
    cd civic-ward-portal
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Configure Environment Variables:
    Create a `.env.local` file:

    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  Run the development server:

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment

Refer to [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions on deploying to Vercel.
