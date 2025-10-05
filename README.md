# ChatGPT-like Web App

This is a simple web application that mimics the behavior of ChatGPT. It's built with FastAPI and uses OpenAI's API to generate responses.

## Features

- A simple HTML interface with a chat history and a text box for input.
- A backend that communicates with the OpenAI API.
- A `/chat` endpoint that returns JSON responses.

## Setup and Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/chatgpt-clone.git
    cd chatgpt-clone
    ```

2.  **Create a virtual environment and activate it:**

    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows use `venv\Scripts\activate`
    ```

3.  **Install the dependencies:**

    ```bash
    pip install -r requirements.txt
    ```

4.  **Set up your environment variables:**

    Create a `.env` file in the root directory and add your OpenAI API key:

    ```
    OPENAI_API_KEY=your_openai_api_key
    ```

    You can get your API key from the [OpenAI website](https://beta.openai.com/account/api-keys).

## How to Run

1.  **Start the FastAPI server:**

    ```bash
    uvicorn main:app --reload
    ```

2.  **Open your browser and navigate to:**

    ```
    http://127.0.0.1:8000
    ```

You can now start chatting with the bot!