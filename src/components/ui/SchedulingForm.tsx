import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Info,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'
import { contactContent } from '../../data/content'
import { formatPhone, onlyDigits } from '../../utils/format'
import { cn } from '../../utils/cn'
import { buttonStyles } from '../../utils/buttonStyles'
import { Button } from '../ui/Button'

type FieldName = 'name' | 'phone' | 'email' | 'interest' | 'message'
type FormValues = Record<FieldName, string>
type TouchedState = Partial<Record<FieldName, boolean>>
type FieldErrors = Partial<Record<FieldName, string>>
type FormStatus = 'idle' | 'sending' | 'success'

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
}

const FIELD_ORDER: FieldName[] = ['name', 'phone', 'email', 'interest', 'message']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SUBMIT_DELAY_MS = 800

/** Validação declarativa: os erros são derivados dos valores a cada render. */
function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const phoneDigits = onlyDigits(values.phone)
  const email = values.email.trim()

  if (name.length === 0) {
    errors.name = 'Informe seu nome para começarmos.'
  } else if (name.length < 2) {
    errors.name = 'O nome precisa ter ao menos 2 caracteres.'
  }

  if (phoneDigits.length === 0) {
    errors.phone = 'Informe um telefone ou WhatsApp com DDD.'
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Número incompleto: inclua o DDD e os 8 ou 9 dígitos.'
  }

  if (email.length === 0) {
    errors.email = 'Informe um e-mail para retornarmos.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Digite um e-mail válido, como nome@email.com.'
  }

  if (values.interest.length === 0) {
    errors.interest = 'Escolha o assunto de interesse.'
  }

  return errors
}

function fieldClasses(hasError: boolean): string {
  return cn(
    'h-12 w-full rounded-2xl border px-4 text-[0.9688rem] text-ink placeholder:text-gray transition-[border-color,background-color] duration-300 hover:border-sand-dark focus:border-primary focus:bg-white focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60',
    hasError ? 'border-danger bg-danger-soft/50' : 'border-sand bg-bg',
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-1.5 text-[0.8125rem] font-semibold leading-snug text-danger"
    >
      <AlertCircle className="mt-px size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>{message}</span>
    </p>
  )
}

/**
 * Formulário "Solicite seu horário": máscara de telefone, validação em tempo
 * real (após o primeiro blur de cada campo ou tentativa de envio), erros com
 * aria-invalid/aria-describedby, estado "Enviando..." simulado por 800 ms e
 * painel de sucesso inline. Nenhum dado sai do navegador.
 */
export function SchedulingForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [touched, setTouched] = useState<TouchedState>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')

  const timerRef = useRef<number | null>(null)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const shouldFocusNameRef = useRef(false)
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({})

  const errors = validate(values)
  const isSending = status === 'sending'
  const selectedInterest = contactContent.form.interestOptions.find(
    (option) => option.value === values.interest,
  )

  // Limpa o temporizador do envio simulado se o componente desmontar antes.
  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    },
    [],
  )

  // Ao entrar em sucesso, move o foco para o título do painel.
  useEffect(() => {
    if (status === 'success') successHeadingRef.current?.focus()
  }, [status])

  // Ao resetar, devolve o foco ao primeiro campo assim que o formulário volta.
  useEffect(() => {
    if (status === 'idle' && shouldFocusNameRef.current) {
      shouldFocusNameRef.current = false
      fieldRefs.current.name?.focus()
    }
  }, [status])

  const showError = (field: FieldName): boolean =>
    Boolean(errors[field]) && (Boolean(touched[field]) || submitAttempted)

  const setFieldValue = (field: FieldName, rawValue: string) => {
    const value = field === 'phone' ? formatPhone(rawValue) : rawValue
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setFieldValue(field, event.target.value)
    }

  const handleBlur = (field: FieldName) => () => {
    setTouched((previous) => (previous[field] ? previous : { ...previous, [field]: true }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSending) return

    setSubmitAttempted(true)
    setTouched({ name: true, phone: true, email: true, interest: true })

    const currentErrors = validate(values)
    const firstInvalid = FIELD_ORDER.find((field) => currentErrors[field])
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    setStatus('sending')
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setStatus('success')
    }, SUBMIT_DELAY_MS)
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setTouched({})
    setSubmitAttempted(false)
    shouldFocusNameRef.current = true
    setStatus('idle')
  }

  const firstName = values.name.trim().split(/\s+/)[0] ?? ''
  const message = values.message.trim()

  return (
    <div>
      <h3
        id="agendamento-title"
        className="font-display text-[1.7rem] font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2rem]"
      >
        {contactContent.form.title}
      </h3>
      <p className="mt-3 max-w-xl text-pretty text-[0.9375rem] leading-[1.7] text-gray">
        {contactContent.form.description}
      </p>

      {status === 'success' ? (
        <div role="status" className="mt-7">
          <div className="rounded-[24px] border border-mint-strong/35 bg-mint/25 p-6 sm:p-7">
            <span
              aria-hidden="true"
              className="grid size-12 place-items-center rounded-full bg-mint text-primary"
            >
              <CheckCircle2 className="size-6" strokeWidth={1.9} />
            </span>
            <h4
              ref={successHeadingRef}
              tabIndex={-1}
              className="mt-5 font-display text-[1.6rem] font-medium leading-tight tracking-[-0.02em] text-ink outline-none"
            >
              Solicitação registrada!
            </h4>
            <p className="mt-3 text-pretty text-[0.9688rem] leading-[1.75] text-ink-soft">
              Obrigado{firstName ? `, ${firstName}` : ''}. Em um atendimento real, nossa equipe
              entraria em contato com opções de horário.
            </p>

            <dl className="mt-6 grid gap-x-6 gap-y-3.5 rounded-2xl border border-sand bg-white p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-primary">
                  Nome
                </dt>
                <dd className="mt-1 break-words font-semibold text-ink">{values.name.trim()}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-primary">
                  Interesse
                </dt>
                <dd className="mt-1 font-semibold leading-snug text-ink">
                  {selectedInterest?.label ?? 'Não informado'}
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-primary">
                  Telefone / WhatsApp
                </dt>
                <dd className="mt-1 font-semibold text-ink">{values.phone}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-primary">
                  E-mail
                </dt>
                <dd className="mt-1 break-words font-semibold text-ink">{values.email.trim()}</dd>
              </div>
              {message ? (
                <div className="sm:col-span-2">
                  <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-primary">
                    Observação
                  </dt>
                  <dd className="mt-1 whitespace-pre-line break-words font-medium leading-relaxed text-ink-soft">
                    {message}
                  </dd>
                </div>
              ) : null}
            </dl>

            <p className="mt-5 flex items-start gap-2 rounded-2xl bg-white/75 p-4 text-xs leading-relaxed text-ink-soft">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Demonstração: esta solicitação foi simulada no seu navegador. Nenhum dado foi
                enviado ou armazenado.
              </span>
            </p>

            <Button
              variant="secondary"
              size="md"
              className="mt-6 w-full sm:w-auto"
              onClick={handleReset}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Enviar outra solicitação
            </Button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} aria-busy={isSending} className="mt-7">
          <fieldset disabled={isSending} className="m-0 min-w-0 border-0 p-0">
            <legend className="sr-only">Dados para solicitação de horário</legend>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="field-name" className="mb-2 block text-sm font-bold text-ink">
                  Nome completo
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.name = node
                  }}
                  id="field-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  placeholder="Como podemos chamar você?"
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  aria-invalid={showError('name') || undefined}
                  aria-describedby={showError('name') ? 'field-name-error' : undefined}
                  className={fieldClasses(showError('name'))}
                />
                <FieldError
                  id="field-name-error"
                  message={showError('name') ? errors.name : undefined}
                />
              </div>

              <div>
                <label htmlFor="field-phone" className="mb-2 block text-sm font-bold text-ink">
                  Telefone ou WhatsApp
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.phone = node
                  }}
                  id="field-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="(11) 99999-0000"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  aria-invalid={showError('phone') || undefined}
                  aria-describedby={showError('phone') ? 'field-phone-error' : undefined}
                  className={fieldClasses(showError('phone'))}
                />
                <FieldError
                  id="field-phone-error"
                  message={showError('phone') ? errors.phone : undefined}
                />
              </div>

              <div>
                <label htmlFor="field-email" className="mb-2 block text-sm font-bold text-ink">
                  E-mail
                </label>
                <input
                  ref={(node) => {
                    fieldRefs.current.email = node
                  }}
                  id="field-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                  placeholder="voce@email.com"
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  aria-invalid={showError('email') || undefined}
                  aria-describedby={showError('email') ? 'field-email-error' : undefined}
                  className={fieldClasses(showError('email'))}
                />
                <FieldError
                  id="field-email-error"
                  message={showError('email') ? errors.email : undefined}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="field-interest" className="mb-2 block text-sm font-bold text-ink">
                  Assunto de interesse
                </label>
                <div className="relative">
                  <select
                    ref={(node) => {
                      fieldRefs.current.interest = node
                    }}
                    id="field-interest"
                    name="interest"
                    required
                    value={values.interest}
                    onChange={handleChange('interest')}
                    onBlur={handleBlur('interest')}
                    aria-invalid={showError('interest') || undefined}
                    aria-describedby={showError('interest') ? 'field-interest-error' : undefined}
                    className={cn(fieldClasses(showError('interest')), 'appearance-none pr-11')}
                  >
                    <option value="">Selecione o assunto de interesse</option>
                    {contactContent.form.interestOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-primary"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <FieldError
                  id="field-interest-error"
                  message={showError('interest') ? errors.interest : undefined}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="field-message" className="mb-2 block text-sm font-bold text-ink">
                  Observação <span className="font-medium text-gray">(opcional)</span>
                </label>
                <textarea
                  ref={(node) => {
                    fieldRefs.current.message = node
                  }}
                  id="field-message"
                  name="message"
                  rows={3}
                  maxLength={400}
                  placeholder="Conte brevemente o que procura ou sua preferência de horário."
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-describedby="field-message-hint"
                  className={cn(
                    fieldClasses(false),
                    'h-auto min-h-[6.5rem] resize-y py-3 leading-relaxed',
                  )}
                />
                <p id="field-message-hint" className="mt-2 text-xs leading-relaxed text-gray">
                  Não inclua informações sensíveis de saúde nesta demonstração.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className={buttonStyles({ size: 'lg', className: 'mt-6 w-full' })}
            >
              {isSending ? (
                <>
                  <LoaderCircle
                    className="size-[1.15rem] animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  Enviando...
                </>
              ) : (
                <>
                  Solicitar horário
                  <ArrowUpRight
                    className="size-[1.15rem] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
            <span role="status" className="sr-only">
              {isSending ? 'Enviando sua solicitação de horário...' : ''}
            </span>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-gray">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Demonstração: os dados ficam apenas no seu navegador e não são enviados nem
                armazenados.
              </span>
            </p>
          </fieldset>
        </form>
      )}
    </div>
  )
}
