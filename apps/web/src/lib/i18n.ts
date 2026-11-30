import type { Lang } from '@claro/shared';

/**
 * Interface labels only. Nothing in this file is medical content: care-team text comes
 * exclusively from @claro/shared sample data and is rendered verbatim.
 * Spanish labels are proposed interface copy pending review with Spanish-speaking patients.
 */
const en = {
  skipToMain: 'Skip to main content',
  claro: 'Claro',
  fictionalSample: 'Fictional sample',
  fictionalNotice: 'Prototype with fictional sample instructions. Not medical advice.',
  language: 'Language',
  textSize: 'Text size',
  standard: 'Standard',
  large: 'Large',
  stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
  steps: ['Language', 'Your next steps', 'Check what I understood', 'Reminders'],
  back: 'Back',
  // Language
  chooseLanguage: 'Choose your language',
  chooseLanguageHelp: 'You can change this later at the top of every screen.',
  continue: 'Continue',
  // Summary
  nextSteps: 'Your next steps',
  checkUnderstood: 'Check what I understood',
  checkUnderstoodHelp: 'A few questions to check what is clear and what to ask about. This is not a test.',
  // Teach-back
  questionOf: (n: number, total: number) => `Question ${n} of ${total}`,
  reviewInstruction: 'Review the instruction',
  checkMyAnswer: 'Check my answer',
  chooseAnswerError: 'Choose an answer to continue.',
  matches: 'This matches your care team’s instructions',
  reviewTogether: 'Let’s review this step together',
  reviewTogetherHelp: 'Here is what your care team wrote. If it is not clear, flag it so your care team can explain.',
  careTeamSaid: 'Your care team’s instruction',
  yourAnswer: 'Your answer',
  flagForCareTeam: 'Flag for my care team',
  flagged: 'Flagged for your care team',
  nextQuestion: 'Next question',
  seeAnswers: 'See my answers',
  // Results
  yourAnswers: 'Your answers',
  resultsHelp: 'This shows what to ask your care team about. It is not a grade or a medical assessment.',
  understood: 'What matched your care team’s instructions',
  flaggedList: 'Flagged for your care team',
  toReview: 'To review with your care team',
  notAnswered: 'Not answered yet',
  answerThis: 'Answer this question',
  noneYet: 'None yet.',
  goToReminders: 'Go to my reminders',
  // Reminders
  reminders: 'Your reminders',
  remindersHelp: 'From your care team’s plan. Marking an item done is only for your own tracking.',
  medicines: 'Medicines',
  followUps: 'Follow-up visits',
  dose: 'Dose',
  when: 'When',
  markDone: 'Mark as done',
  markedDone: 'Marked done by you',
  addToCalendar: 'Add to calendar',
  calendarHelp: 'Saves a calendar file to your phone. The event title does not name your medicine.',
  calendarMedTitle: 'Medicine reminder (Claro)',
  calendarVisitTitle: 'Care team appointment (Claro)',
  calendarFooter: 'From your care team’s plan. Fictional sample from the Claro prototype.',
  backToSummary: 'Back to my next steps',
  // Ask
  ask: 'Ask my care team',
  askHelp: 'Write a question in your own words. In this prototype, it is saved on this device for the care team view.',
  yourQuestion: 'Your question',
  sendToCareTeam: 'Send to my care team',
  askEmpty: 'Write your question before sending.',
  askSaved: 'Saved for your care team. You can ask another question.',
  // Errors
  unavailable: 'These instructions aren’t available',
  unavailableHelp: 'Check the link from your care team, or ask them to send it again.',
};

export type Strings = typeof en;

const es: Strings = {
  skipToMain: 'Ir al contenido principal',
  claro: 'Claro',
  fictionalSample: 'Ejemplo ficticio',
  fictionalNotice: 'Prototipo con instrucciones ficticias de ejemplo. No es consejo médico.',
  language: 'Idioma',
  textSize: 'Tamaño del texto',
  standard: 'Estándar',
  large: 'Grande',
  stepOf: (n, total) => `Paso ${n} de ${total}`,
  steps: ['Idioma', 'Sus próximos pasos', 'Revisar lo que entendí', 'Recordatorios'],
  back: 'Atrás',
  chooseLanguage: 'Elija su idioma',
  chooseLanguageHelp: 'Puede cambiarlo después en la parte de arriba de cada pantalla.',
  continue: 'Continuar',
  nextSteps: 'Sus próximos pasos',
  checkUnderstood: 'Revisar lo que entendí',
  checkUnderstoodHelp:
    'Unas preguntas para ver qué está claro y qué preguntar. No es un examen.',
  questionOf: (n, total) => `Pregunta ${n} de ${total}`,
  reviewInstruction: 'Ver la instrucción',
  checkMyAnswer: 'Revisar mi respuesta',
  chooseAnswerError: 'Elija una respuesta para continuar.',
  matches: 'Esto coincide con las instrucciones de su equipo de atención',
  reviewTogether: 'Repasemos este paso juntos',
  reviewTogetherHelp:
    'Esto es lo que escribió su equipo de atención. Si no está claro, márquelo para que su equipo se lo explique.',
  careTeamSaid: 'Instrucción de su equipo de atención',
  yourAnswer: 'Su respuesta',
  flagForCareTeam: 'Marcar para mi equipo de atención',
  flagged: 'Marcado para su equipo de atención',
  nextQuestion: 'Siguiente pregunta',
  seeAnswers: 'Ver mis respuestas',
  yourAnswers: 'Sus respuestas',
  resultsHelp:
    'Aquí ve qué preguntarle a su equipo de atención. No es una calificación ni una evaluación médica.',
  understood: 'Lo que coincidió con las instrucciones de su equipo de atención',
  flaggedList: 'Marcado para su equipo de atención',
  toReview: 'Para repasar con su equipo de atención',
  notAnswered: 'Sin responder',
  answerThis: 'Responder esta pregunta',
  noneYet: 'Nada por ahora.',
  goToReminders: 'Ir a mis recordatorios',
  reminders: 'Sus recordatorios',
  remindersHelp:
    'Del plan de su equipo de atención. Marcar algo como hecho es solo para su propio control.',
  medicines: 'Medicinas',
  followUps: 'Citas de seguimiento',
  dose: 'Dosis',
  when: 'Cuándo',
  markDone: 'Marcar como hecho',
  markedDone: 'Marcado como hecho por usted',
  addToCalendar: 'Agregar al calendario',
  calendarHelp:
    'Guarda un archivo de calendario en su teléfono. El título del evento no nombra su medicina.',
  calendarMedTitle: 'Recordatorio de medicina (Claro)',
  calendarVisitTitle: 'Cita con su equipo de atención (Claro)',
  calendarFooter: 'Del plan de su equipo de atención. Ejemplo ficticio del prototipo Claro.',
  backToSummary: 'Volver a mis próximos pasos',
  ask: 'Preguntar a mi equipo de atención',
  askHelp:
    'Escriba una pregunta con sus propias palabras. En este prototipo, se guarda en este dispositivo para la vista de la clínica.',
  yourQuestion: 'Su pregunta',
  sendToCareTeam: 'Enviar a mi equipo de atención',
  askEmpty: 'Escriba su pregunta antes de enviarla.',
  askSaved: 'Guardado para su equipo de atención. Puede hacer otra pregunta.',
  unavailable: 'Estas instrucciones no están disponibles',
  unavailableHelp: 'Revise el enlace de su equipo de atención o pídales que se lo envíen de nuevo.',
};

export const STRINGS: Record<Lang, Strings> = { en, es };

export const LANGUAGE_NAMES: Record<Lang, string> = { en: 'English', es: 'Español' };
