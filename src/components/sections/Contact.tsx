'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, Github, Linkedin, Mail, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      // EmailJS 또는 API Route 연동 시 여기에 구현
      // 현재는 시뮬레이션
      await new Promise((res) => setTimeout(res, 1500));
      console.log('Form data:', data);
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl text-sm
    bg-[var(--bg-card)] border transition-all duration-200 outline-none
    text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]
    focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-glow)]
    ${hasError ? 'border-red-500/60' : 'border-[var(--border)]'}`;

  return (
    <section id="contact" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            연락하기
          </h2>
          <p className="text-[var(--text-secondary)] mb-14 max-w-lg">
            새로운 기회나 협업 제안은 언제든 환영합니다. 메시지를 남겨주시면 빠르게 답변드리겠습니다.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Left: Info */}
          <FadeIn direction="left" className="md:col-span-2">
            <div className="space-y-8">
              {/* Contact info */}
              <div className="space-y-4">
                {[
                  { icon: Mail, label: '이메일', value: 'hello@kimjunho.dev', href: 'mailto:hello@kimjunho.dev' },
                  { icon: Github, label: 'GitHub', value: 'github.com/kimjunho', href: 'https://github.com' },
                  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/kimjunho', href: 'https://linkedin.com' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 card group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center
                        bg-[var(--accent-glow)] text-[var(--accent)]
                        group-hover:bg-[var(--accent)] group-hover:text-white
                        transition-all duration-200"
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">{label}</div>
                      <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Availability note */}
              <div className="card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">현재 채용 가능</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  풀타임 포지션 및 프리랜서 프로젝트 모두 검토 가능합니다.
                  평균 응답 시간은 24시간 이내입니다.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right: Form */}
          <FadeIn direction="right" delay={0.1} className="md:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    이름 <span className="text-red-400">*</span>
                  </label>
                  <input
                    {...register('name', { required: '이름을 입력해주세요.' })}
                    placeholder="홍길동"
                    className={inputClass(!!errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    이메일 <span className="text-red-400">*</span>
                  </label>
                  <input
                    {...register('email', {
                      required: '이메일을 입력해주세요.',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '올바른 이메일 형식이 아닙니다.' },
                    })}
                    type="email"
                    placeholder="hello@example.com"
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  제목 <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('subject', { required: '제목을 입력해주세요.' })}
                  placeholder="채용 문의 / 프로젝트 협업 제안"
                  className={inputClass(!!errors.subject)}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                  메시지 <span className="text-red-400">*</span>
                </label>
                <textarea
                  {...register('message', {
                    required: '메시지를 입력해주세요.',
                    minLength: { value: 10, message: '최소 10자 이상 입력해주세요.' },
                  })}
                  rows={5}
                  placeholder="안녕하세요, 저는..."
                  className={`${inputClass(!!errors.message)} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2
                  py-3.5 rounded-xl font-semibold text-sm
                  bg-[var(--accent)] text-white
                  hover:opacity-90 disabled:opacity-60
                  transition-all duration-200
                  shadow-lg shadow-[var(--accent-glow)]"
              >
                {status === 'loading' ? (
                  <><Loader2 size={16} className="animate-spin" /> 전송 중...</>
                ) : (
                  <><Send size={16} /> 메시지 보내기</>
                )}
              </button>

              {/* Status feedback */}
              {status === 'success' && (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
                  <CheckCircle size={16} />
                  메시지가 성공적으로 전송되었습니다. 빠르게 답변드리겠습니다!
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  <AlertCircle size={16} />
                  전송 중 오류가 발생했습니다. 이메일로 직접 연락해주세요.
                </div>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
