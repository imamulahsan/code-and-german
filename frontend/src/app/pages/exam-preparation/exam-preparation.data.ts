export type ExamSkillId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';
export interface ExamVideo {
  id: string;
  youtubeId: string | null;
  title: string;
  creator: string;
  exam: string;
  description: string;
  sourceUrl: string | null;
}
export interface ExamSkill {
  id: ExamSkillId;
  name: string;
  english: string;
  number: string;
  headline: string;
  description: string;
  practiceTitle: string;
  task: string;
  steps: string[];
  videos: readonly ExamVideo[];
}

function pendingVideos(
  id: ExamSkillId,
  name: string,
  focus: string,
): ExamVideo[] {
  return Array.from({ length: 9 }, (_, index) => ({
    id: `${id}-${index + 2}`,
    youtubeId: null,
    title: `${name} Video ${(index + 2).toString().padStart(2, '0')}`,
    creator: 'Video link pending',
    exam: 'B1',
    description: `Another ${focus} practice video will be added here. Choose an available video to start learning now.`,
    sourceUrl: null,
  }));
}

// Starter video links checked against their publishers' YouTube listings.
// Add more videos to the relevant skill to grow its library.
export const EXAM_SKILLS: readonly ExamSkill[] = [
  {
    id: 'lesen',
    name: 'Lesen',
    english: 'Reading',
    number: '01',
    headline: 'Read between the lines.',
    description:
      'Explore reading strategies, recognise key information, and practise understanding a text before choosing an answer.',
    practiceTitle: 'Read for meaning. Then look closer.',
    task: 'Find a short German article about student life. Read it once for the main idea, then again for the details.',
    steps: [
      'Summarise the main idea in one sentence.',
      'Find three useful expressions and write your own examples.',
      'Explain whether you agree with the author, and why.',
    ],
    videos: [
      {
        id: 'c04GmWr1IAg',
        youtubeId: 'c04GmWr1IAg',
        title: 'Lesen B1: Tipps und Beispiel',
        creator: 'Deutsch kompakt',
        exam: 'Goethe B1',
        description:
          'A reading tutorial with an example task and strategies for approaching the first reading section.',
        sourceUrl: 'https://www.youtube.com/watch?v=c04GmWr1IAg',
      },
      ...pendingVideos('lesen', 'Lesen', 'reading'),
    ],
  },
  {
    id: 'hoeren',
    name: 'Hören',
    english: 'Listening',
    number: '02',
    headline: 'Tune in to the details.',
    description:
      'Practise listening for the main message and important details. Pause, repeat, and compare what you understood.',
    practiceTitle: 'Catch the message, one listen at a time.',
    task: 'Choose a short German audio clip or a lesson video. Listen once without pausing, then replay it to check the details.',
    steps: [
      'Write down who is speaking and what the topic is.',
      'Listen again and note three key details.',
      'Retell what you heard in your own words.',
    ],
    videos: [
      {
        id: 'hHj4fqcacUw',
        youtubeId: 'hHj4fqcacUw',
        title: 'Hören B1 Teil 1: Prüfungsvorbereitung',
        creator: 'Learn German',
        exam: 'Goethe B1',
        description:
          'Listening practice for the first section of Goethe-Zertifikat B1, with opportunities to pause and repeat.',
        sourceUrl: 'https://www.youtube.com/watch?v=hHj4fqcacUw',
      },
      ...pendingVideos('hoeren', 'Hören', 'listening'),
    ],
  },
  {
    id: 'schreiben',
    name: 'Schreiben',
    english: 'Writing',
    number: '03',
    headline: 'Give your ideas a structure.',
    description:
      'Explore model writing tasks and learn how to organise a clear message, connect your ideas, and review your own work.',
    practiceTitle: 'Give your ideas a clear structure.',
    task: 'A classmate has invited you to a study group, but you cannot come. Write a friendly email in German.',
    steps: [
      'Thank your classmate and explain why you cannot attend.',
      'Suggest another day and a place to meet.',
      'Check your greeting, word order, verb endings, and closing.',
    ],
    videos: [
      {
        id: 'EtPj-9UlAhE',
        youtubeId: 'EtPj-9UlAhE',
        title: 'Schreiben Teil 1: Goethe-Zertifikat B1',
        creator: 'Deutsch mit Marija',
        exam: 'Goethe B1',
        description:
          'A writing tutorial built around an example task, with advice for planning and developing your own answer.',
        sourceUrl: 'https://www.youtube.com/watch?v=EtPj-9UlAhE',
      },
      ...pendingVideos('schreiben', 'Schreiben', 'writing'),
    ],
  },
  {
    id: 'sprechen',
    name: 'Sprechen',
    english: 'Speaking',
    number: '04',
    headline: 'Find your voice in German.',
    description:
      'Observe a speaking-exam example, practise expressing your ideas, and build confidence responding to a conversation partner.',
    practiceTitle: 'Make your point. Keep the conversation going.',
    task: 'Plan a welcome evening for new international students with a study partner. Speak in German, or record both sides yourself.',
    steps: [
      'Suggest a time, a place, and something to do.',
      'Respond to a different suggestion and give a reason.',
      'Agree on a plan, then summarise your decision aloud.',
    ],
    videos: [
      {
        id: 'YggtVH9BoSE',
        youtubeId: 'YggtVH9BoSE',
        title: 'Goethe-Zertifikat B1: Modul Sprechen',
        creator: 'Goethe-Zertifikat B1 speaking example',
        exam: 'Goethe B1',
        description:
          'Watch an example of the B1 speaking module and use it to reflect on your own speaking practice.',
        sourceUrl: 'https://www.youtube.com/watch?v=YggtVH9BoSE',
      },
      ...pendingVideos('sprechen', 'Sprechen', 'speaking'),
    ],
  },
];
