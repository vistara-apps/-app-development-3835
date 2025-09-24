import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAIGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateEntry = async (mood) => {
    setIsGenerating(true);
    
    try {
      // Generate journal text
      const textPrompt = `Write a thoughtful, personal journal entry (2-3 paragraphs) for someone feeling ${mood.label.toLowerCase()}. 
        Make it introspective, authentic, and relatable. Don't use the word "journal" in the entry. 
        Write in first person as if the user wrote it themselves. Keep it conversational and genuine.`;

      const textResponse = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a compassionate AI that helps people process their emotions through journaling. Write authentic, personal entries that feel genuine and introspective.'
          },
          {
            role: 'user',
            content: textPrompt
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
      });

      const generatedText = textResponse.choices[0]?.message?.content || 
        `Today I'm feeling ${mood.label.toLowerCase()}. There's something about this mood that feels significant - like it's trying to tell me something important about where I am right now in life.

        I notice how my thoughts seem to flow differently when I'm in this headspace. Sometimes our emotions are messengers, carrying insights we might miss if we don't take the time to really sit with them and listen.`;

      // For demo purposes, we'll use a placeholder for the doodle
      // In production, this would call DALL-E or another image generation API
      const doodlePrompt = `Simple, minimalist doodle representing ${mood.label.toLowerCase()} mood, sketch style, black and white`;
      
      // Simulate image generation delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const entry = {
        moodInput: mood,
        generatedText,
        generatedDoodleUrl: null, // Would be set from actual image generation
        doodlePrompt,
      };

      return entry;

    } catch (error) {
      console.error('AI generation failed:', error);
      
      // Fallback entry if AI fails
      return {
        moodInput: mood,
        generatedText: `Today I'm feeling ${mood.label.toLowerCase()}. It's interesting how moods can shift throughout the day, like weather patterns in our inner landscape. 

        I'm taking a moment to acknowledge this feeling without judgment, just observing where I am emotionally right now. Sometimes that's enough - just being present with what is.`,
        generatedDoodleUrl: null,
        doodlePrompt: `Doodle representing ${mood.label.toLowerCase()} mood`,
      };
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateEntry,
    isGenerating,
  };
}