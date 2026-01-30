
import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Chinmaya Gayathri",
  contact: "+1(669)-499-7290 | chinmayagayathri98@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://linkedin.com/in/chinmayagayathri" },
    { label: "Github", url: "https://github.com/chinmayagayathri" }
  ],
  experience: [
    {
      company: "Quadrant Technology (Trinity Online)",
      role: "GenAI System Architect",
      period: "June 2025 - Present",
      location: "Seattle, WA",
      highlights: [
        "Architecting distributed GenAI pipelines for 10M+ token daily throughput using PyTorch and vLLM.",
        "Engineering high-recall RAG systems with hybrid search and cross-encoder re-ranking, achieving 35% latency reduction.",
        "Designing sophisticated multi-agent workflows using LangGraph and LangChain for autonomous task decomposition.",
        "Developing specialized Prompt Engineering strategies (Chain-of-Thought, ReAct) to minimize hallucination in financial contexts.",
        "Optimizing LLM inference costs by 40% through intelligent prompt caching and dynamic token allocation."
      ]
    },
    {
      company: "San Jose State University",
      role: "Research Assistant (LLM & CV)",
      period: "Jan 2025 - June 2025",
      location: "San Jose, CA",
      highlights: [
        "Fine-tuning Llama-3 variants using RLHF and DPO for specialized gait recognition reasoning.",
        "Designed multimodal RAG architectures merging sensor time-series data with text-based clinical descriptions.",
        "Optimized inference latency to <100ms for real-time human-in-the-loop AI systems."
      ]
    },
    {
      company: "NeuroLeap",
      role: "AI Engineer (LLM Infrastructure)",
      period: "May 2024 - Sep 2024",
      location: "San Jose, CA",
      highlights: [
        "Built enterprise-scale vector databases and semantic search layers using Pinecone and Weaviate.",
        "Developed automated evaluation pipelines for LLM responses using G-Eval and custom prompt metrics.",
        "Integrated Knowledge Graphs with LLMs to provide structured context for complex reasoning tasks."
      ]
    },
    {
      company: "Apexon",
      role: "Machine Learning Engineer",
      period: "June 2019 - Dec 2022",
      location: "Bangalore, India",
      highlights: [
        "Engineered production NLP services for sentiment analysis and entity extraction using Transformer models.",
        "Built CV pipelines for real-time eye tracking, published as IEEE research.",
        "Optimized ETL pipelines for high-velocity data, improving downstream ML model performance by 20%."
      ]
    }
  ],
  skills: [
    { category: "Generative AI Stack", items: ["LLMs (GPT-4, Gemini, Llama)", "LangChain", "LangGraph", "AutoGPT", "vLLM", "Prompt Engineering"] },
    { category: "Retrieval & Memory", items: ["RAG", "Vector DBs (Pinecone, Weaviate)", "Hybrid Search", "Semantic Cache", "GraphRAG"] },
    { category: "Prompt Strategies", items: ["Chain-of-Thought", "Few-Shot", "Self-Consistency", "ReAct", "DSPy", "Prompt Tuning"] },
    { category: "ML & Deep Learning", items: ["PyTorch", "TensorFlow", "HuggingFace", "Transformers", "Fine-tuning", "PEFT/LoRA"] },
    { category: "Engineering & MLOps", items: ["Python", "Docker", "Kubernetes", "Weights & Biases", "LangSmith", "CI/CD for LLMs"] },
    { category: "Data Architecture", items: ["Spark", "PostgreSQL", "BigQuery", "NoSQL", "Knowledge Graphs", "ETL Optimization"] }
  ],
  education: [
    {
      degree: "Master's in Data Science (GenAI focus)",
      school: "San Jose State University",
      location: "San Jose, CA",
      details: "GPA: 3.54/4.0. Thesis: Optimizing Multimodal Transformers for Sequence Reasoning."
    },
    {
      degree: "Bachelor's in Computer Science",
      school: "M S Ramaiah University",
      location: "Bangalore, India",
      details: "CGPA: 4/4. Focus: Core Algorithms and Neural Architectures."
    }
  ],
  projects: [
    {
      name: "DocuChat Pro",
      description: "Advanced Agentic RAG system featuring autonomous task planning, multi-document cross-referencing, and hallucination guardrails.",
      tech: ["LangGraph", "Gemini Pro", "Pinecone", "Python"]
    },
    {
      name: "PromptOptim",
      description: "Framework for automated prompt evaluation and iterative refinement using LLM-as-a-judge and genetic algorithms.",
      tech: ["DSPy", "Weights & Biases", "FastAPI", "React"]
    }
  ],
  publications: [
    {
      title: "PIN Authorization via Real-Time Gaze Tracking & Dynamic Keypads (IEEE)",
      link: "#",
      year: "2020"
    }
  ]
};
