# **App Name**: PharmaNomic AI

## Core Features:

- Molecule Analysis: Accept user input for a molecule name or research prompt to initiate the analysis.
- PDF Upload: Allow users to upload internal PDF documents for analysis and summarization.
- Agent Orchestration: A master agent orchestrates worker agents to fetch and synthesize data from various sources. Includes a tool that uses reasoning to incorporate information in its outputs, based on the collected data.
- IQVIA Insights: Retrieve market size, CAGR, and therapy dynamics for the specified molecule and country using the IQVIA Insights Agent.
- Patent Landscape: Query a USPTO API to gather data on patent filings, expiry dates, and freedom-to-operate (FTO) flags.
- Report Generation: Convert aggregated results into a PDF summary and a 5-slide PPT presentation, stored in Firebase Storage.
- Report Archive: Maintain a timestamped archive of generated reports for easy access and future reference in Firestore.

## Style Guidelines:

- Primary color: Deep teal (#008080) for conveying trustworthiness, intelligence, and a connection to the pharmaceutical and health industries.
- Background color: Light teal (#E0F8F8), a lighter tint of the primary color to create a calm and professional atmosphere.
- Accent color: Soft lavender (#E6E6FA) to add a touch of sophistication without being distracting, while remaining analogous to the primary.
- Body and headline font: 'Inter', a sans-serif font that will be used for a clean, modern, and highly readable user interface.
- Use clean and professional icons, related to data analysis, pharmaceuticals, and research. Avoid any decorative or unnecessary styling.
- Design a clean and intuitive layout that allows users to easily input molecule names, upload documents, view real-time task statuses, and access analysis results. Use clear section dividers to distinguish the results from different agents.
- Incorporate subtle animations such as progress loaders during data fetching and transitions between UI sections to improve user experience.