# Makeup Store API

RESTful API for managing users and products for a makeup store.

## Prerequisites
- Node.js installed.
- SQL Server installed and running.
- **IMPORTANT: TCP/IP must be enabled for SQL Server.**

## Enabling TCP/IP (Required)
The API uses TCP/IP to connect to the database. By default, this may be disabled on new SQL Server Express installations.
1.  Open **SQL Server Configuration Manager**.
2.  Expand **SQL Server Network Configuration**.
3.  Click **Protocols for SQLEXPRESS**.
4.  If **TCP/IP** is `Disabled`, right-click it and select **Enable**.
5.  Restart the **SQL Server (SQLEXPRESS)** service for changes to take effect.

## Installation & Setup
1.  Run `start.bat` to install dependencies, set up the database, and start the server.
    - If you see `ETIMEOUT` or connection errors, double-check the TCP/IP steps above.

## API Endpoints
(See previous sections...)
