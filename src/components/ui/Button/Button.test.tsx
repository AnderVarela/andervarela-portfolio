import { fireEvent, render, screen } from '@testing-library/react';

import { Button } from './Button';
import { ButtonVariants } from './Button.types';

describe('Button', () => {
  it('calls onClick when pressed', () => {
    const handleClick = vi.fn();
    render(<Button label="Copiar email" onClick={handleClick} />);

    fireEvent.click(screen.getByRole('button', { name: 'Copiar email' }));

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('applies the style of its variant', () => {
    render(<Button label="Tema claro" variant={ButtonVariants.Secondary} onClick={vi.fn()} />);

    expect(screen.getByRole('button')).toHaveClass('button', 'secondary');
  });
});
