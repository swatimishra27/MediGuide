// LangChain vector store, loaded from the index built by build-index.js.
import { MemoryVectorStore } from '@langchain/classic/vectorstores/memory'
import { createEmbeddings } from './embeddings.js'
import chunks from './index.json' with { type: 'json' }

let store

function getStore() {
  if (!store) {
    store = new MemoryVectorStore(createEmbeddings())
    store.memoryVectors = chunks.map(({ content, embedding, metadata }) => ({ content, embedding, metadata }))
  }
  return store
}

export async function searchByMeaning({ question }) {
  const matches = await getStore().similaritySearch(question.slice(0, 300), 6)
  return JSON.stringify(matches.map((doc) => ({ ...doc.metadata, text: doc.pageContent })))
}
