import { render, screen } from '@testing-library/react';

import { Text } from './Text';
import { TextTones, TextTypes } from './Text.types';

describe('Text', () => {
  it('renders a paragraph by default', () => {
    render(<Text kind={TextTypes.P} label="Hola" />);

    expect(screen.getByText('Hola').tagName).toBe('P');
  });

  it('renders a span inside parents that only accept inline content', () => {
    render(<Text kind={TextTypes.Code} label="GitHub" isInline />);

    expect(screen.getByText('GitHub').tagName).toBe('SPAN');
  });

  it('applies the kind and tone styles', () => {
    render(<Text kind={TextTypes.Caption} label="2026" tone={TextTones.Muted} />);

    expect(screen.getByText('2026')).toHaveClass('caption', 'toneMuted');
  });
});
