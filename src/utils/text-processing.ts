export const NUMBER_WORD_MAP: Record<string, string> = {
  'ноль': '0', 'один': '1', 'два': '2', 'три': '3', 'четыре': '4', 
  'пять': '5', 'шесть': '6', 'семь': '7', 'восемь': '8', 'девять': '9', 'десять': '10',
  'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
  'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10'
};

export const processTranscript = (transcript: string): string => {
  return transcript.split(/\s+/).map(word => {
    const lowerWord = word.toLowerCase().replace(/[.,!?;:]/g, '');
    return NUMBER_WORD_MAP[lowerWord] || word;
  }).join(' ');
};
