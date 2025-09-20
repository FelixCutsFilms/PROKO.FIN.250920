import { FC } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";

interface LegalProps {
  type: 'privacy' | 'terms';
}

export const Legal: FC<LegalProps> = ({ type }) => {
  return (
    <Link to={`/legal/${type}`}>
      <Button variant="ghost" size="sm">
        {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      </Button>
    </Link>
  );
};