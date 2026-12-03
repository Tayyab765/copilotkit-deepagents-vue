# ADDED: the Vue quickstart only sets up BuiltInAgent and never shows a Deep Agent. This is the Deep Agents
# quickstart's own agent (https://docs.copilotkit.ai/deepagents/quickstart, "Create your Deep Agent", Python tab, main.py),
# verbatim, used by the guide pages that give no agent of their own. Served by `langgraph dev`.
from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware

def get_weather(location: str):
    """Get weather for a location"""
    return f"The weather in {location} is sunny."

agent = create_deep_agent(
    model="openai:gpt-6-luna",
    tools=[get_weather],
    middleware=[CopilotKitMiddleware()], # for frontend tools and context
    system_prompt="You are a helpful research assistant.",
)
