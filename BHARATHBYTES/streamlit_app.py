import streamlit as st
import time
import pandas as pd
import random

# Page Config
st.set_page_config(
    page_title="AI Content Assistant",
    page_icon="✨",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Simulation of AI Services
def simulate_ai_generation(prompt, type_):
    with st.spinner(f"Generating {type_}..."):
        time.sleep(1.5)
        return f"""
        **[AI Generated {type_}]**
        
        Based on your prompt: *"{prompt}"*
        
        Here is a draft content piece designed for high engagement. 
        In a real scenario, this would call specifically trained models.
        
        *Key focus: Audience retention and clarity.*
        """

# Sidebar Navigation
with st.sidebar:
    st.title("Antigravity Content")
    page = st.radio(
        "Navigation",
        ["Dashboard", "AI Helper", "Transformer", "Discovery", "Personalization", "Planning", "Analytics"]
    )
    st.markdown("---")
    st.caption("v1.0.0 | Python Edition")

# Main Content
if page == "Dashboard":
    st.title("Dashboard")
    st.markdown("### Good evening, User 👋")
    
    col1, col2, col3 = st.columns(3)
    col1.metric("Content Created", "24", "+2 this week")
    col2.metric("Engagement Score", "87/100", "+5%")
    col3.metric("Scheduled Posts", "8", "Next: 2h")

    st.markdown("### Recent Activity")
    activity_data = {
        "Action": ["Created Blog Post", "Scheduled Tweet", "Analyzed Metrics", "Updated Bio"],
        "Time": ["2h ago", "5h ago", "1d ago", "2d ago"],
        "Status": ["Draft", "Scheduled", "Completed", "Live"]
    }
    st.dataframe(pd.DataFrame(activity_data), use_container_width=True)

elif page == "AI Helper":
    st.title("AI Content Creator")
    st.markdown("Generate blog posts, social media captions, and scripts.")
    
    content_type = st.selectbox("Content Type", ["Blog Post", "Social Media Caption", "Video Script", "Email"])
    prompt = st.text_area("What should this content be about?", height=150)
    
    if st.button("Generate Content", type="primary"):
        if prompt:
            result = simulate_ai_generation(prompt, content_type)
            st.success("Content Generated!")
            st.markdown(result)
        else:
            st.warning("Please enter a prompt.")

elif page == "Transformer":
    st.title("Content Transformer")
    st.info("Repurpose your content for different platforms.")
    source_text = st.text_area("Paste your source content here")
    target_format = st.selectbox("Convert to", ["Twitter Thread", "LinkedIn Post", "Summary Bullet Points"])
    if st.button("Transform"):
        st.markdown("### Transformed Content")
        st.write(f"Converting to {target_format}...")

elif page == "Discovery":
    st.title("Smart Discovery")
    st.write("Trending topics validation coming soon.")

elif page == "Personalization":
    st.title("Personalization Engine")
    st.write("Audience targeting settings.")

elif page == "Planning":
    st.title("Content Planner")
    st.date_input("Select Date")
    st.write("Calendar view placeholder.")

elif page == "Analytics":
    st.title("Analytics")
    st.bar_chart({"Views": [100, 200, 150, 400], "Likes": [10, 20, 15, 50]})
    st.line_chart([1, 5, 2, 6, 2, 8])

