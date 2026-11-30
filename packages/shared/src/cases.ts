import type { DischargeCase } from './types';

/**
 * FICTIONAL SAMPLE DATA for prototype testing only. No real patient, clinician, or
 * clinic. The Spanish text is pre-written sample content and has NOT had the qualified
 * clinical translation review required before use with real patients.
 */

const reviewedOn = {
  en: 'Reviewed by your care team on Monday, November 30, 2026',
  es: 'Revisado por su equipo de atención el lunes 30 de noviembre de 2026',
};

export const pneumoniaCase: DischargeCase = {
  id: 'pneumonia-sample',
  fictional: true,
  clinicName: {
    en: 'Riverbend Community Clinic (fictional)',
    es: 'Clínica Comunitaria Riverbend (ficticia)',
  },
  title: {
    en: 'Pneumonia: going home on antibiotics',
    es: 'Neumonía: regreso a casa con antibióticos',
  },
  reviewedOn,
  summary: [
    {
      id: 'today',
      heading: { en: 'Do today', es: 'Hoy' },
      items: [
        {
          en: 'Pick up your amoxicillin at the pharmacy today.',
          es: 'Recoja su amoxicilina en la farmacia hoy.',
        },
        {
          en: 'Rest at home and drink plenty of water.',
          es: 'Descanse en casa y tome mucha agua.',
        },
      ],
    },
    {
      id: 'medicines',
      heading: { en: 'Medicines', es: 'Medicinas' },
      items: [
        {
          en: 'Take amoxicillin 1,000 mg by mouth 3 times a day for 5 days, starting tomorrow morning.',
          es: 'Tome amoxicilina 1,000 mg por la boca 3 veces al día durante 5 días, empezando mañana por la mañana.',
        },
        {
          en: 'Take every dose until the medicine is gone, even if you feel better.',
          es: 'Tome todas las dosis hasta terminar la medicina, aunque se sienta mejor.',
        },
      ],
    },
    {
      id: 'follow-up',
      heading: { en: 'Follow-up visit', es: 'Cita de seguimiento' },
      items: [
        {
          en: 'See Dr. Rivera at Riverbend Community Clinic on Friday, December 4, 2026 at 10:30 AM.',
          es: 'Vea a la Dra. Rivera en la Clínica Comunitaria Riverbend el viernes 4 de diciembre de 2026 a las 10:30 a. m.',
        },
      ],
    },
    {
      id: 'get-help',
      heading: { en: 'When to get help', es: 'Cuándo buscar ayuda' },
      items: [
        {
          en: 'Call 911 right away if you have trouble breathing or your lips turn blue.',
          es: 'Llame al 911 de inmediato si tiene dificultad para respirar o si sus labios se ponen azules.',
        },
        {
          en: 'Call the clinic at (555) 010-0142 if your fever is 102°F (38.9°C) or higher after 3 days of antibiotics.',
          es: 'Llame a la clínica al (555) 010-0142 si su fiebre es de 102 °F (38.9 °C) o más después de 3 días de antibióticos.',
        },
      ],
    },
  ],
  teachBack: [
    {
      id: 'amox-frequency',
      prompt: {
        en: 'How many times a day should you take amoxicillin?',
        es: '¿Cuántas veces al día debe tomar amoxicilina?',
      },
      options: [
        { id: 'a', text: { en: '1 time a day', es: '1 vez al día' } },
        { id: 'b', text: { en: '3 times a day', es: '3 veces al día' } },
        { id: 'c', text: { en: 'Only when I feel sick', es: 'Solo cuando me sienta mal' } },
      ],
      correctOptionId: 'b',
      source: {
        en: 'Take amoxicillin 1,000 mg by mouth 3 times a day for 5 days, starting tomorrow morning.',
        es: 'Tome amoxicilina 1,000 mg por la boca 3 veces al día durante 5 días, empezando mañana por la mañana.',
      },
    },
    {
      id: 'amox-finish',
      prompt: {
        en: 'What should you do if you feel better after 2 days?',
        es: '¿Qué debe hacer si se siente mejor después de 2 días?',
      },
      options: [
        { id: 'a', text: { en: 'Stop taking amoxicillin', es: 'Dejar de tomar la amoxicilina' } },
        {
          id: 'b',
          text: {
            en: 'Keep taking every dose until the medicine is gone',
            es: 'Seguir tomando todas las dosis hasta terminar la medicina',
          },
        },
        { id: 'c', text: { en: 'Take half the dose', es: 'Tomar la mitad de la dosis' } },
      ],
      correctOptionId: 'b',
      source: {
        en: 'Take every dose until the medicine is gone, even if you feel better.',
        es: 'Tome todas las dosis hasta terminar la medicina, aunque se sienta mejor.',
      },
    },
    {
      id: 'follow-up-when',
      prompt: { en: 'When is your follow-up visit?', es: '¿Cuándo es su cita de seguimiento?' },
      options: [
        {
          id: 'a',
          text: {
            en: 'Friday, December 4, 2026 at 10:30 AM',
            es: 'El viernes 4 de diciembre de 2026 a las 10:30 a. m.',
          },
        },
        { id: 'b', text: { en: 'Next month', es: 'El próximo mes' } },
        { id: 'c', text: { en: 'Only if I feel worse', es: 'Solo si me siento peor' } },
      ],
      correctOptionId: 'a',
      source: {
        en: 'See Dr. Rivera at Riverbend Community Clinic on Friday, December 4, 2026 at 10:30 AM.',
        es: 'Vea a la Dra. Rivera en la Clínica Comunitaria Riverbend el viernes 4 de diciembre de 2026 a las 10:30 a. m.',
      },
    },
    {
      id: 'breathing',
      prompt: {
        en: 'What should you do if you have trouble breathing?',
        es: '¿Qué debe hacer si tiene dificultad para respirar?',
      },
      options: [
        { id: 'a', text: { en: 'Wait for my follow-up visit', es: 'Esperar a mi cita de seguimiento' } },
        { id: 'b', text: { en: 'Call 911 right away', es: 'Llamar al 911 de inmediato' } },
        {
          id: 'c',
          text: { en: 'Take an extra dose of amoxicillin', es: 'Tomar una dosis extra de amoxicilina' },
        },
      ],
      correctOptionId: 'b',
      source: {
        en: 'Call 911 right away if you have trouble breathing or your lips turn blue.',
        es: 'Llame al 911 de inmediato si tiene dificultad para respirar o si sus labios se ponen azules.',
      },
    },
  ],
  medications: [
    {
      id: 'amoxicillin',
      name: { en: 'Amoxicillin', es: 'Amoxicilina' },
      dose: { en: '1,000 mg (2 capsules of 500 mg)', es: '1,000 mg (2 cápsulas de 500 mg)' },
      schedule: {
        en: '3 times a day: 8 AM, 2 PM, and 10 PM, for 5 days (December 1–5, 2026)',
        es: '3 veces al día: 8 a. m., 2 p. m. y 10 p. m., durante 5 días (del 1 al 5 de diciembre de 2026)',
      },
      calendar: {
        events: [
          { startLocal: '2026-12-01T08:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
          { startLocal: '2026-12-01T14:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
          { startLocal: '2026-12-01T22:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
        ],
      },
    },
  ],
  followUps: [
    {
      id: 'clinic-visit',
      what: {
        en: 'Follow-up visit with Dr. Rivera at Riverbend Community Clinic',
        es: 'Cita de seguimiento con la Dra. Rivera en la Clínica Comunitaria Riverbend',
      },
      when: {
        en: 'Friday, December 4, 2026 at 10:30 AM (Eastern Time)',
        es: 'Viernes 4 de diciembre de 2026 a las 10:30 a. m. (hora del Este)',
      },
      calendar: { startUtc: '2026-12-04T15:30:00Z', durationMinutes: 30 },
    },
  ],
};

export const ankleCase: DischargeCase = {
  id: 'ankle-sample',
  fictional: true,
  clinicName: {
    en: 'Lakeside Urgent Care (fictional)',
    es: 'Atención Urgente Lakeside (ficticia)',
  },
  title: {
    en: 'Broken ankle: splint and follow-up',
    es: 'Tobillo fracturado: férula y seguimiento',
  },
  reviewedOn,
  summary: [
    {
      id: 'today',
      heading: { en: 'Do today', es: 'Hoy' },
      items: [
        { en: 'Keep your splint on and keep it dry.', es: 'Mantenga la férula puesta y seca.' },
        {
          en: 'Raise your ankle above the level of your heart when you sit or lie down.',
          es: 'Eleve el tobillo por encima del nivel del corazón cuando esté sentado o acostado.',
        },
      ],
    },
    {
      id: 'medicines',
      heading: { en: 'Medicines', es: 'Medicinas' },
      items: [
        {
          en: 'Take ibuprofen 400 mg by mouth with food 3 times a day for pain, for up to 5 days.',
          es: 'Tome ibuprofeno 400 mg por la boca con comida 3 veces al día para el dolor, hasta por 5 días.',
        },
      ],
    },
    {
      id: 'moving',
      heading: { en: 'Moving around', es: 'Cómo moverse' },
      items: [
        {
          en: 'Use your crutches. Do not put any weight on your injured ankle until the orthopedic team says it is OK.',
          es: 'Use sus muletas. No apoye peso en el tobillo lesionado hasta que el equipo de ortopedia le diga que puede hacerlo.',
        },
      ],
    },
    {
      id: 'follow-up',
      heading: { en: 'Follow-up visits', es: 'Citas de seguimiento' },
      items: [
        {
          en: 'See the orthopedic team at Lakeside Orthopedics on Tuesday, December 8, 2026 at 10:30 AM.',
          es: 'Vea al equipo de ortopedia en Lakeside Orthopedics el martes 8 de diciembre de 2026 a las 10:30 a. m.',
        },
        {
          en: 'Go to your physical therapy evaluation at Lakeside Physical Therapy on Tuesday, December 15, 2026 at 2:00 PM.',
          es: 'Vaya a su evaluación de fisioterapia en Lakeside Physical Therapy el martes 15 de diciembre de 2026 a las 2:00 p. m.',
        },
      ],
    },
    {
      id: 'get-help',
      heading: { en: 'When to get help', es: 'Cuándo buscar ayuda' },
      items: [
        {
          en: 'Get help right away if your toes turn blue, pale, or cold, or you cannot feel them.',
          es: 'Busque ayuda de inmediato si los dedos del pie se ponen azules, pálidos o fríos, o si no los puede sentir.',
        },
        {
          en: 'Call 911 for a medical emergency. Call the clinic at (555) 010-0177 for other questions.',
          es: 'Llame al 911 si tiene una emergencia médica. Llame a la clínica al (555) 010-0177 para otras preguntas.',
        },
      ],
    },
  ],
  teachBack: [
    {
      id: 'weight',
      prompt: {
        en: 'Can you put weight on your injured ankle before your orthopedic visit?',
        es: '¿Puede apoyar peso en el tobillo lesionado antes de su cita de ortopedia?',
      },
      options: [
        { id: 'a', text: { en: 'Yes, if it does not hurt', es: 'Sí, si no me duele' } },
        {
          id: 'b',
          text: {
            en: 'No, I use my crutches and keep weight off it',
            es: 'No, uso mis muletas y no apoyo peso en él',
          },
        },
        { id: 'c', text: { en: 'Yes, after 2 days', es: 'Sí, después de 2 días' } },
      ],
      correctOptionId: 'b',
      source: {
        en: 'Use your crutches. Do not put any weight on your injured ankle until the orthopedic team says it is OK.',
        es: 'Use sus muletas. No apoye peso en el tobillo lesionado hasta que el equipo de ortopedia le diga que puede hacerlo.',
      },
    },
    {
      id: 'ibuprofen-how',
      prompt: { en: 'How should you take ibuprofen?', es: '¿Cómo debe tomar el ibuprofeno?' },
      options: [
        { id: 'a', text: { en: 'With food, 3 times a day', es: 'Con comida, 3 veces al día' } },
        {
          id: 'b',
          text: {
            en: 'On an empty stomach, as often as I want',
            es: 'Con el estómago vacío, las veces que quiera',
          },
        },
        { id: 'c', text: { en: 'Only at bedtime', es: 'Solo antes de dormir' } },
      ],
      correctOptionId: 'a',
      source: {
        en: 'Take ibuprofen 400 mg by mouth with food 3 times a day for pain, for up to 5 days.',
        es: 'Tome ibuprofeno 400 mg por la boca con comida 3 veces al día para el dolor, hasta por 5 días.',
      },
    },
    {
      id: 'toes',
      prompt: {
        en: 'What should you do if your toes turn pale or cold?',
        es: '¿Qué debe hacer si los dedos del pie se ponen pálidos o fríos?',
      },
      options: [
        { id: 'a', text: { en: 'Wait until my next visit', es: 'Esperar hasta mi próxima cita' } },
        { id: 'b', text: { en: 'Take more ibuprofen', es: 'Tomar más ibuprofeno' } },
        { id: 'c', text: { en: 'Get help right away', es: 'Buscar ayuda de inmediato' } },
      ],
      correctOptionId: 'c',
      source: {
        en: 'Get help right away if your toes turn blue, pale, or cold, or you cannot feel them.',
        es: 'Busque ayuda de inmediato si los dedos del pie se ponen azules, pálidos o fríos, o si no los puede sentir.',
      },
    },
    {
      id: 'ortho-when',
      prompt: { en: 'When is your orthopedic visit?', es: '¿Cuándo es su cita de ortopedia?' },
      options: [
        { id: 'a', text: { en: 'Next month', es: 'El próximo mes' } },
        {
          id: 'b',
          text: {
            en: 'Tuesday, December 8, 2026 at 10:30 AM',
            es: 'El martes 8 de diciembre de 2026 a las 10:30 a. m.',
          },
        },
        { id: 'c', text: { en: 'Only if the pain gets worse', es: 'Solo si el dolor empeora' } },
      ],
      correctOptionId: 'b',
      source: {
        en: 'See the orthopedic team at Lakeside Orthopedics on Tuesday, December 8, 2026 at 10:30 AM.',
        es: 'Vea al equipo de ortopedia en Lakeside Orthopedics el martes 8 de diciembre de 2026 a las 10:30 a. m.',
      },
    },
  ],
  medications: [
    {
      id: 'ibuprofen',
      name: { en: 'Ibuprofen', es: 'Ibuprofeno' },
      dose: { en: '400 mg (2 tablets of 200 mg)', es: '400 mg (2 tabletas de 200 mg)' },
      schedule: {
        en: '3 times a day with food: 8 AM, 2 PM, and 8 PM, for up to 5 days (December 1–5, 2026)',
        es: '3 veces al día con comida: 8 a. m., 2 p. m. y 8 p. m., hasta por 5 días (del 1 al 5 de diciembre de 2026)',
      },
      calendar: {
        events: [
          { startLocal: '2026-12-01T08:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
          { startLocal: '2026-12-01T14:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
          { startLocal: '2026-12-01T20:00', durationMinutes: 15, rrule: 'FREQ=DAILY;COUNT=5' },
        ],
      },
    },
  ],
  followUps: [
    {
      id: 'ortho-visit',
      what: {
        en: 'Orthopedic visit at Lakeside Orthopedics to check your ankle',
        es: 'Cita de ortopedia en Lakeside Orthopedics para revisar su tobillo',
      },
      when: {
        en: 'Tuesday, December 8, 2026 at 10:30 AM (Eastern Time)',
        es: 'Martes 8 de diciembre de 2026 a las 10:30 a. m. (hora del Este)',
      },
      calendar: { startUtc: '2026-12-08T15:30:00Z', durationMinutes: 45 },
    },
    {
      id: 'pt-visit',
      what: {
        en: 'Physical therapy evaluation at Lakeside Physical Therapy',
        es: 'Evaluación de fisioterapia en Lakeside Physical Therapy',
      },
      when: {
        en: 'Tuesday, December 15, 2026 at 2:00 PM (Eastern Time)',
        es: 'Martes 15 de diciembre de 2026 a las 2:00 p. m. (hora del Este)',
      },
      calendar: { startUtc: '2026-12-15T19:00:00Z', durationMinutes: 60 },
    },
  ],
};

export const CASES: readonly DischargeCase[] = [pneumoniaCase, ankleCase];
