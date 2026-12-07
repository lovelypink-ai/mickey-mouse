import {
  Award,
  CheckCircle2,
  ImagePlus,
  MessageSquare,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AnswerMode,
  DialogueEntry,
  Pronoun,
  RoutineItem,
  StrictnessMode,
  TimeGranularity,
} from '../types/dialogue';
import { ROUTINE_ITEMS } from '../utils/timeParser';

interface PracticeSidebarProps {
  studentName: string;
  stars: number;
  correctCount: number;
  answerMode: AnswerMode;
  onChangeAnswerMode: (mode: AnswerMode) => void;
  strictnessMode: StrictnessMode;
  onChangeStrictnessMode: (mode: StrictnessMode) => void;
  pronounFilter: Pronoun | 'mixed';
  onChangePronounFilter: (p: Pronoun | 'mixed') => void;
  granularityFilter: TimeGranularity | 'all';
  onChangeGranularityFilter: (g: TimeGranularity | 'all') => void;
  activeRoutineId?: RoutineItem['id'];
  onSelectRoutine: (routine: RoutineItem) => void;
  dialogueLog: DialogueEntry[];
  customHeadUrl: string | null;
  customDanceUrl: string | null;
  onUploadHead: (url: string | null) => void;
  onUploadDance: (url: string | null) => void;
}

export function PracticeSidebar({
  studentName,
  stars,
  correctCount,
  answerMode,
  onChangeAnswerMode,
  strictnessMode,
  onChangeStrictnessMode,
  pronounFilter,
  onChangePronounFilter,
  granularityFilter,
  onChangeGranularityFilter,
  activeRoutineId,
  onSelectRoutine,
  dialogueLog,
  customHeadUrl,
  customDanceUrl,
  onUploadHead,
  onUploadDance,
}: PracticeSidebarProps) {
  return (
    <aside className="flex flex-col gap-5">
      {/* Student Progress Summary */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">目前學生</p>
            <p className="text-lg font-display font-bold text-slate-900 mt-0.5">
              {studentName || '尚未報上名字'}
            </p>
          </div>
          <div className="flex items-center gap-5 text-right">
            <div>
              <p className="text-xs text-slate-500">答對題數</p>
              <p className="text-xl font-mono font-bold tabular-nums text-slate-900">
                {correctCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 flex items-center justify-end gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                星星
              </p>
              <p className="text-xl font-mono font-bold tabular-nums text-amber-600">
                {stars}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Settings */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <SlidersHorizontal className="w-4 h-4 text-slate-600" />
          <span>題目與評分設定</span>
        </div>

        {/* Pronoun Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            主詞人稱 (Pronoun)
          </label>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl">
            {(['mixed', 'he', 'she', 'they'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onChangePronounFilter(item)}
                className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pronounFilter === item
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item === 'mixed' ? '隨機' : item}
              </button>
            ))}
          </div>
        </div>

        {/* Time Granularity Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            時間類型 (整點 / 半點 / 分)
          </label>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'all', label: '全部' },
                { id: 'whole', label: '整點' },
                { id: 'half', label: '半點' },
                { id: 'minutes', label: '幾分' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeGranularityFilter(opt.id)}
                className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  granularityFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Answer Mode */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            作答模式
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeAnswerMode('clock')}
              className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                answerMode === 'clock'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              看時鐘答題
            </button>
            <button
              type="button"
              onClick={() => onChangeAnswerMode('free')}
              className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                answerMode === 'free'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              自由回答時間
            </button>
          </div>
        </div>

        {/* Strictness Mode */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            口說要求
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeStrictnessMode('flexible')}
              className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                strictnessMode === 'flexible'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              彈性 (時間即可)
            </button>
            <button
              type="button"
              onClick={() => onChangeStrictnessMode('sentence')}
              className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                strictnessMode === 'sentence'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              須說完整句子
            </button>
          </div>
        </div>
      </section>

      {/* Daily Routine Word Bank */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            日常作息單字庫 (點擊指定練習)
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {ROUTINE_ITEMS.map((item) => {
            const isActive = item.id === activeRoutineId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectRoutine(item)}
                className={`w-full flex items-center justify-between gap-3 py-2.5 px-2.5 text-left rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-red-50 text-red-900 font-semibold'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="text-sm truncate">{item.label}</span>
                <span className="text-xs text-slate-500 shrink-0">
                  {item.zhLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Dialogue Log */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
          <MessageSquare className="w-4 h-4 text-slate-600" />
          <span>對話紀錄</span>
        </div>
        {dialogueLog.length === 0 ? (
          <p className="text-xs text-slate-500">對話開始後會顯示在這裡。</p>
        ) : (
          <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
            {dialogueLog.slice(-6).map((entry) => (
              <div
                key={entry.id}
                className="text-xs leading-relaxed pb-2 border-b border-slate-100 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center justify-between gap-2 text-slate-400 mb-0.5">
                  <span className="font-semibold text-slate-600">
                    {entry.speaker === 'mickey' ? 'Mickey' : studentName || 'Student'}
                  </span>
                  <span className="font-mono tabular-nums">{entry.timestamp}</span>
                </div>
                <p className="text-slate-800 flex items-start gap-1.5">
                  {entry.isCorrect && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  <span>{entry.text}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
      {/* Optional Custom Mickey Character Upload for Teachers */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <ImagePlus className="w-4 h-4 text-slate-600" />
            <span>替換正版授權圖檔</span>
          </div>
          {(customHeadUrl || customDanceUrl) && (
            <button
              type="button"
              onClick={() => {
                onUploadHead(null);
                onUploadDance(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>恢復預設</span>
            </button>
          )}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          若課堂有自備正版授權之米老鼠 PNG / GIF 圖檔，可在此直接上傳替換。
        </p>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex items-center justify-center px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer transition-colors whitespace-nowrap">
            <span>{customHeadUrl ? '已更換大頭圖' : '上傳大頭圖'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  if (typeof reader.result === 'string') {
                    onUploadHead(reader.result);
                  }
                };
                reader.readAsDataURL(file);
              }}
            />
          </label>
          <label className="flex items-center justify-center px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer transition-colors whitespace-nowrap">
            <span>{customDanceUrl ? '已更換跳舞圖' : '上傳跳舞圖/GIF'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  if (typeof reader.result === 'string') {
                    onUploadDance(reader.result);
                  }
                };
                reader.readAsDataURL(file);
              }}
            />
          </label>
        </div>
      </section>
    </aside>
  );
}
