export type ExamGrade = 'X' | 'XI' | 'XII';

export type ExamSubject =
  | 'pai'
  | 'pkn'
  | 'bahasa_indonesia'
  | 'matematika'
  | 'bahasa_inggris'
  | 'sejarah'
  | 'pjok'
  | 'seni_budaya'
  | 'pkwu'
  | 'kimia'
  | 'ekonomi'
  | 'fisika'
  | 'kka';

export interface SubjectMeta {
  id: ExamSubject;
  name: string;
  shortName: string;
  description: string;
}

export type QuestionType =
  | 'pg'
  | 'pg_kompleks'
  | 'benar_salah'
  | 'menjodohkan'
  | 'isian_singkat'
  | 'uraian';

export type CognitiveLevel = 'L1' | 'L2' | 'L3';

export type CompetencyDomain = 'literasi' | 'numerasi';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type TrueFalseValue = 'B' | 'S';

export interface StimulusTable {
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
}

export type StimulusVisualType =
  | 'x_stimulus_2_plots'
  | 'x_stimulus_7_hyacinth_growth'
  | 'x_stimulus_9_cage_dock'
  | 'x_stimulus_10_snail_scatter'
  | 'stimulus_1_line_chart'
  | 'stimulus_2_karawo_blocks'
  | 'stimulus_3_hyacinth_bar'
  | 'stimulus_4_loan_bar'
  | 'stimulus_7_corn_bar'
  | 'stimulus_9_tribune_seats'
  | 'xii_stimulus_1_scatter'
  | 'xii_stimulus_2_scatter'
  | 'xii_stimulus_7_regression'
  | 'xii_stimulus_8_scatter'
  | 'xii_stimulus_10_scatter'
  | 'kimia_xii_stimulus_4_volta'
  | 'kimia_xii_stimulus_11_korosi'
  | 'kimia_xii_stimulus_13_diagram_fase'
  | 'pkwu_x_stimulus_7_flowchart'
  | 'pkwu_x_stimulus_11_poster'
  | 'pkwu_x_stimulus_14_sales_and_box'
  | 'pkwu_xi_stimulus_11_weave_and_cylinder'
  | 'fisika_x_stimulus_3_lintasan'
  | 'fisika_x_stimulus_24_grafik_st'
  | 'fisika_x_stimulus_29_mikrometer'
  | 'fisika_x_stimulus_34_motor'
  | 'kka_x_stimulus_1_multimedia'
  | 'kka_x_stimulus_2_produksi'
  | 'kka_x_stimulus_5_piksel'
  | 'kka_x_stimulus_7_jangkauan'
  | 'kka_x_stimulus_8_evaluasi'
  | 'kka_x_stimulus_9_bantuan'
  | 'kka_x_stimulus_10_confusion'
  | 'bing_x_stimulus_2_chat'
  | 'bing_x_stimulus_5_post'
  | 'bing_x_stimulus_7_groupchat'
  | 'bing_x_stimulus_10_banner'
  | 'bing_x_stimulus_12_poster'
  | 'bing_x_stimulus_20_certificate'
  | 'bing_x_stimulus_26_debate'
  | 'bing_x_stimulus_28_barchart'
  | 'bing_x_stimulus_34_linechart'
  | 'bing_xi_stimulus_1_sea'
  | 'bing_xi_stimulus_2_bubohu'
  | 'bing_xi_stimulus_3_dulanga'
  | 'bing_xi_stimulus_5_masjid'
  | 'bing_xi_stimulus_6_walima'
  | 'bing_xi_stimulus_7_poster_data'
  | 'bing_xi_stimulus_8_karawo'
  | 'bing_xii_stimulus_1_rafi'
  | 'bing_xii_stimulus_2_lake'
  | 'bing_xii_stimulus_3_maulid'
  | 'bing_xii_stimulus_4_mangrove'
  | 'bing_xii_stimulus_5_dual'
  | 'bing_xii_stimulus_6_beach'
  | 'bing_xii_stimulus_7_fish_mangrove';

export interface Stimulus {
  id: number;
  title: string;
  questionRange: string;
  paragraphs: string[];
  extraLines?: string[];
  table?: StimulusTable;
  extraTable?: StimulusTable;
  visualType?: StimulusVisualType;
  note: string;
}

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
}

export interface TrueFalseStatement {
  index: 1 | 2 | 3;
  text: string;
  correct: TrueFalseValue;
}

export interface MatchingItem {
  index: 1 | 2 | 3;
  text: string;
  correct: OptionLetter;
}

export interface EssayRubricAspect {
  id: string;
  aspectName: string;
  maxScore: number;
  score2Desc: string;
  score1Desc: string;
  score0Desc: string;
}

export interface BaseQuestion {
  number: number;
  stimulusId: number;
  type: QuestionType;
  level: CognitiveLevel;
  domain: CompetencyDomain;
  topic: string;
  prompt: string;
  maxScore: number;
  explanation: string;
}

export interface PGQuestion extends BaseQuestion {
  type: 'pg';
  options: QuestionOption[];
  correctAnswer: OptionLetter;
  maxScore: number;
}

export interface PGKompleksQuestion extends BaseQuestion {
  type: 'pg_kompleks';
  instruction: string;
  options: QuestionOption[];
  correctAnswers: [OptionLetter, OptionLetter, OptionLetter];
  partialRule?: 'per_correct' | 'two_right_only';
  maxScore: 3;
}

export interface BenarSalahQuestion extends BaseQuestion {
  type: 'benar_salah';
  statements: TrueFalseStatement[];
  maxScore: number;
}

export interface MenjodohkanQuestion extends BaseQuestion {
  type: 'menjodohkan';
  instruction?: string;
  leftItems: MatchingItem[];
  rightOptions: QuestionOption[];
  maxScore: number;
}

export interface IsianSingkatQuestion extends BaseQuestion {
  type: 'isian_singkat';
  inputPrefix?: string;
  placeholder?: string;
  correctAnswerText: string;
  acceptedExactValues?: string[];
  acceptedNumericValue?: number;
  partialUnitPatterns?: string[];
  partialFormulaNumberPairs?: [number, number][];
  scoringRubricNotes?: string[];
  maxScore: number;
}

export interface UraianQuestion extends BaseQuestion {
  type: 'uraian';
  idealAnswer: string[];
  alternativeAnswers: string[];
  rubric: EssayRubricAspect[];
  maxScore: number;
}

export type ExamQuestion =
  | PGQuestion
  | PGKompleksQuestion
  | BenarSalahQuestion
  | MenjodohkanQuestion
  | IsianSingkatQuestion
  | UraianQuestion;

export type UserAnswersMap = {
  [questionNumber: number]:
    | OptionLetter
    | OptionLetter[]
    | Partial<Record<1 | 2 | 3, TrueFalseValue | OptionLetter>>
    | string
    | undefined;
};

export interface EssayAspectEvaluation {
  aspectName: string;
  score: number;
  maxScore?: number;
  reason: string;
}

export interface EssayGradingResult {
  questionNumber: number;
  totalScore: number;
  maxScore: number;
  aspects: EssayAspectEvaluation[];
  overallFeedback: string;
  gradedBy: 'ai' | 'blank' | 'pending' | 'error';
  errorMessage?: string;
}

export interface QuestionScoreDetail {
  questionNumber: number;
  type: QuestionType;
  level: CognitiveLevel;
  domain: CompetencyDomain;
  stimulusId: number;
  score: number;
  maxScore: number;
  status: 'correct' | 'partial' | 'wrong' | 'unanswered' | 'pending';
  summaryNote: string;
}

export interface ParticipantProfile {
  name: string;
  studentNumber: string;
  className: string;
}

export interface ActiveExamSession {
  sessionId: string;
  examSubject?: ExamSubject;
  examGrade?: ExamGrade;
  deviceId?: string;
  shuffleSeed?: string;
  resumeCode?: string;
  syncToken?: string;
  resumeCount?: number;
  tokenVerified?: boolean;
  tokenVerifiedAt?: number;
  profile: ParticipantProfile;
  startedAt: number;
  deadlineAt: number;
  currentQuestionIndex: number;
  answers: UserAnswersMap;
  doubtfulNumbers: number[];
}

export interface ExamAttempt {
  attemptId: string;
  examSubject?: ExamSubject;
  examGrade?: ExamGrade;
  profile: ParticipantProfile;
  startedAt: number;
  submittedAt: number;
  durationSeconds: number;
  autoSubmitted: boolean;
  answers: UserAnswersMap;
  doubtfulNumbers: number[];
  objectiveScore: number;
  essayScore: number;
  totalScore: number;
  essayStatus: 'completed' | 'partial_error' | 'grading';
  essayError?: string;
  essayEvaluations: Record<number, EssayGradingResult>;
  questionDetails: Record<number, QuestionScoreDetail>;
  serverSynced?: boolean;
}

export interface ActiveSessionServerRecord {
  sessionId: string;
  examSubject?: ExamSubject;
  examGrade?: ExamGrade;
  resumeCode?: string;
  resumeCount?: number;
  lastResumedAt?: number;
  savedAnswerCount?: number;
  profile: ParticipantProfile;
  startedAt: number;
  deadlineAt: number;
  lastSeenAt: number;
  currentQuestionNumber: number;
  answeredCount: number;
  doubtfulCount: number;
  status: 'active' | 'kicked';
  kickReason?: string;
}

export interface ExamPack {
  packKey: string;
  subjectId: ExamSubject;
  grade: ExamGrade;
  label: string;
  title: string;
  subject: string;
  subtitle: string;
  available: boolean;
  unavailableReason?: string;
  isCustom?: boolean;
  stimuli: Stimulus[];
  stimulusMap: Record<number, Stimulus>;
  questions: ExamQuestion[];
  essayNumbers: number[];
}

export type AppRoute = 'dashboard' | 'exam' | 'admin';
