
import { Routes, Route, Link, useParams } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';
import { Details } from '../pages/details/Details';
import { HomePage } from '../pages/Home';
import { Favoritos } from '../pages/favoritos/Favoritos';


function DetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <Box>
      <Details key={id} idLivro={id} />

      <Button
        component={Link}
        to="/"
        variant="contained"
        sx={{ mt: 3 }}
      >
        Voltar ao início
      </Button>
    </Box>
  );
}


function About() {
  return (
    <Box>
      <Typography variant="h4" color="primary" gutterBottom>
        Sobre o projeto
      </Typography>

      <Typography>
        Aplicação desenvolvida para a disciplina de
        Tecnologia para Front-End Avançado da UNIESP.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        <strong>Discentes:</strong> João Lucas, Letícia Santos,
        Mauro Sérgio, Marcelo Pereira e Samanta Hellen.
      </Typography>
    </Box>
  );
}


function NotFound() {
  return (
    <Box>
      <Typography variant="h3" color="primary">
        Erro 404
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Página não encontrada.
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
        sx={{ mt: 3 }}
      >
        Voltar ao início
      </Button>
    </Box>
  );
}

export default function AppRoutes() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/livro/:id" element={<DetailsPage />} />
        <Route path="/sobre" element={<About />} />

        {/* Página de livros favoritos */}
        <Route path="/favoritos" element={<Favoritos />} />

        {/* Página não encontrada */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  );
}
