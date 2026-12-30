'use strict';

document.documentElement.classList.add('js');

const projectDetails = {
  llama: {
    title: 'Medical LLM Fine-Tuning', category: 'LLM engineering / domain adaptation',
    description: 'A Llama 3.1 8B instruction fine-tuning pipeline for medical question-answering, using parameter-efficient LoRA adapters.',
    features: ['Loads instruction-format datasets and a local base model with Hugging Face Transformers.', 'Uses PyTorch and PEFT/LoRA with configurable training, gradient accumulation, and checkpoint saving.', 'Saves both the latest adapter and the best adapter selected by epoch average training loss.', 'My evaluation: average BERTScore F1 of 0.809 on 7,321 iCliniq examples.'],
    note: 'BERTScore measures semantic similarity. This project result is not a measurement of clinical accuracy.',
    reference: { title: 'ChatDoctor (Li et al., 2023)', url: 'https://arxiv.org/abs/2303.14070', description: 'My implementation adapts Llama 3.1 8B using PEFT/LoRA for medical question-answering.' },
    repo: 'Llama_fine_tuning'
  },
  blog: {
    title: 'Multi-Agent Blog Writer', category: 'Agentic AI / human-in-the-loop writing',
    description: 'A React/TypeScript and FastAPI writing studio powered by LangGraph. Discover sourced topics, review evidence and outlines, and refine individual sections before finalizing an article.',
    features: [
      'Discovers and ranks article ideas with Tavily research using freshness, supporting evidence, and coverage gaps; sends selected topics directly to the writing workspace.',
      'Requires human review of sources, outlines, and written sections, with server-side approval checks before the workflow advances.',
      'Checks citations in human-edited Markdown and blocks finalization when a citation-required section lacks an approved source link.',
      'Regenerates individual sections while preserving edits elsewhere, and autosaves source, outline, and section edits in the browser across refreshes.',
      'Falls back from Groq to Gemini for transient provider failures and invalid structured responses, with per-step logs for model calls, searches, and retries.',
      'Persists run history in SQLite, renders completed articles with optional generated images, and exports Markdown and images together as a ZIP.'
    ],
    note: 'Built with React/TypeScript, FastAPI, and LangGraph. The repository includes local setup and Docker Compose instructions for running the frontend and backend together.',
    repo: 'multi-agent-blog-writing'
  },
  streammind: {
    title: 'StreamMind', category: 'Generative AI / full-stack application',
    description: 'A Groq-powered conversational application with a FastAPI backend, React/Vite and Streamlit interfaces, and persistent SQLite storage.',
    features: ['Streams assistant responses and supports runtime model selection and configurable generation settings.', 'Stores sessions, pinned chats, personas, searchable history, and persistent documents.', 'Supports message regeneration, editable questions, document Q&A, and exports.', 'Adds Whisper voice transcription, web search with citations, and a Streamlit admin dashboard.'],
    note: 'Explore the repository to run the application locally. The portfolio links to source code rather than a hosted chat demo.',
    repo: 'StreamMind'
  },
  interview: {
    title: 'Interview Coach', category: 'Applied AI / interview preparation',
    description: 'A React and FastAPI interview workspace that turns a resume and job description into tailored preparation, voice practice, and adaptive daily exercises.',
    features: [
      'Extracts resume PDFs and job descriptions to generate questions, fit analysis, skill-gap feedback, and preparation plans.',
      'Supports voice practice with reviewable transcription, answer evaluation, and follow-up questions based on previous answers.',
      'Persists resumable interview sessions and tracks score trends, recurring feedback, and topics needing more practice.',
      'Offers a daily practice queue with weak-topic questions, retries, and adaptive difficulty, plus history export and data controls.'
    ],
    note: 'The React/Bun frontend works with the FastAPI backend; the original Streamlit UI remains available. The screenshot is an empty-workspace preview using sample configuration, not an AI-generated interview result.',
    repo: 'interview-coach'
  },
  rag: {
    title: 'LangGraph RAG Chatbot', category: 'Agentic AI / retrieval-augmented generation',
    description: 'A progression of LangGraph chatbot implementations, from basic conversation to tools, persistent memory, and document-grounded retrieval.',
    features: ['Builds conversations with StateGraph, streaming responses, and unique chat thread IDs.', 'Uses SQLite checkpoints to save and resume conversations.', 'Demonstrates web search, calculator and stock tools, plus MCP tool integration.', 'Indexes uploaded PDFs using Hugging Face embeddings and FAISS, with separate retrieval context for each chat thread.'],
    note: 'The repository contains multiple backend/frontend examples. Select a matching pair and configure the services you use.',
    repo: 'chatbot-in-langgraph'
  },
  tokenizers: {
    title: 'Tokenizer Implementations', category: 'NLP / learning from first principles',
    description: 'A collection of study implementations and notebooks explaining how subword tokenizers are trained, encoded, decoded, and saved.',
    features: ['Implements BPE, WordPiece, Unigram, and Byte-Level BPE in Python.', 'Demonstrates both Unigram and BPE model types with the official SentencePiece package.', 'Includes step-by-step notebooks, examples, configuration, and model persistence.', 'Tests training behavior, encoding/decoding, deterministic outputs, invalid settings, and dataset streaming.'],
    note: 'The token illustration on this portfolio is conceptual; segmentation depends on the tokenizer and its trained vocabulary.',
    repo: 'tokenizer_implementations'
  },
  churn: {
    title: 'ANN Customer Churn Prediction', category: 'Machine learning / classification',
    description: 'An artificial neural network project exploring customer churn prediction with the Churn_Modelling dataset.',
    features: ['Contains experimentation, hyperparameter-tuning, and prediction notebooks.', 'Stores a trained model alongside a scaler and categorical encoder artifacts.', 'Includes an app.py entry point for the prediction application.', 'The same repository also includes a salary regression experiment.'],
    note: 'No accuracy figure is stated here because the repository README does not document a verified evaluation result.',
    repo: 'ANN-Classification-Churn'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth > 540) closeMenu(); });

const cards = [...document.querySelectorAll('.project-card')];
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    cards.forEach(card => {
      const show = selected === 'all' || card.dataset.category.split(' ').includes(selected);
      card.hidden = !show;
      if (show) visible += 1;
    });
    document.querySelector('.project-count').textContent = `${visible} project${visible === 1 ? '' : 's'}`;
  });
});

const dialog = document.querySelector('#project-dialog');
document.querySelectorAll('[data-detail]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectDetails[button.dataset.detail];
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-category').textContent = project.category;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-features').replaceChildren(...project.features.map(feature => {
      const item = document.createElement('li');
      item.textContent = feature;
      return item;
    }));
    document.querySelector('#dialog-note').textContent = project.note;
    const reference = document.querySelector('#dialog-reference');
    reference.replaceChildren();
    reference.hidden = !project.reference;
    if (project.reference) {
      const label = document.createElement('strong');
      label.textContent = 'Research reference: ';
      const link = document.createElement('a');
      link.textContent = project.reference.title;
      link.href = project.reference.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const description = document.createElement('span');
      description.textContent = project.reference.description;
      reference.append(label, 'Inspired by ', link, '.', description);
    }

    document.querySelector('#dialog-link').href = `https://github.com/tiwamit4/${project.repo}`;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });

let copyTimeout;
document.querySelector('.copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  clearTimeout(copyTimeout);
  try {
    await navigator.clipboard.writeText('tiwamit4@gmail.com');
    status.textContent = 'Email copied!';
  } catch {
    status.textContent = 'Email: tiwamit4@gmail.com';
  }
  copyTimeout = setTimeout(() => { status.textContent = ''; }, 4000);
});
document.querySelector('#year').textContent = new Date().getFullYear();
