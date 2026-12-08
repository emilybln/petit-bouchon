import styled from '@emotion/styled'

export const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(4)};
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(4)};
`

export const Title = styled.h1`
  font-size: 1.5rem;
  margin: 0;
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.space(3)};
`

export const Button = styled.button<{ variant?: 'primary' | 'ghost' }>`
  appearance: none;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: ${({ theme }) => `${theme.space(2)} ${theme.space(4)}`};
  cursor: pointer;
  background: ${({ theme, variant = 'primary' }) =>
    variant === 'primary' ? theme.colors.primary : 'transparent'};
  color: ${({ theme, variant = 'primary' }) =>
    variant === 'primary' ? theme.colors.primaryText : theme.colors.primary};

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  font-size: 0.9rem;

  input,
  select,
  textarea {
    padding: ${({ theme }) => theme.space(2)};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.surface};
  }
`

export const FieldError = styled.span`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.8rem;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.space(3)};
`

export const Muted = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  margin: 0;
`
