def get_agent_response(message):

    message = message.lower()

    if "hello" in message:
        return "Hello! Welcome to AI Agent."

    elif "python" in message:
        return "Python is a popular programming language."

    elif "api" in message:
        return "API allows two applications to communicate."

    elif "your name" in message:
        return "I am your AI Agent Assistant."
    
    else:
        return "Thank you! How can I help you?"