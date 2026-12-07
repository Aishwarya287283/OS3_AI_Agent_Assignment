from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory
import config

llm = ChatOpenAI(model=config.MODEL_NAME, api_key=config.OPENAI_API_KEY)

prompt = ChatPromptTemplate.from_messages([
    ("system", config.SYSTEM_PROMPT),
    MessagesPlaceholder("history"),
    ("human", "{input}"),
])

store = {}

def get_history(session_id: str):
    if session_id not in store:
        store[session_id] = InMemoryChatMessageHistory()
    return store[session_id]

chain = RunnableWithMessageHistory(
    prompt | llm,
    get_history,
    input_messages_key="input",
    history_messages_key="history",
)

def ask(session_id: str, message: str) -> str:
    result = chain.invoke(
        {"input": message},
        config={"configurable": {"session_id": session_id}},
    )
    return result.content

def get_messages(session_id: str):
    return [
        {"role": "user" if m.type == "human" else "assistant", "content": m.content}
        for m in get_history(session_id).messages
    ]