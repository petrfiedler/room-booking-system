import { useRouter } from 'next/router';
import { Card } from '@/components/Card';
import { Cards } from '@/components/Cards';
import { Main } from '@/components/Main';

const Rooms = () => {
  const router = useRouter();
  return (
    <Main>
      <h1>Místnosti</h1>
      <Cards>
        <Card href="#">Card 1</Card>
        <Card href="#">Card 2</Card>
        <Card href="#">Card 3</Card>
        <Card href="#">Card 4</Card>
        <Card href="#">Card 5</Card>
        <Card href="#">Card 6</Card>
        <Card>Card 7</Card>
      </Cards>
    </Main>
  );
};

export default Rooms;
