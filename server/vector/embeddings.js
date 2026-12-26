import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai'

// The index and the user's question must use the same model and size.
export const createEmbeddings = () =>
  new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model: 'gemini-embedding-001',
    outputDimensionality: 768,
  })
