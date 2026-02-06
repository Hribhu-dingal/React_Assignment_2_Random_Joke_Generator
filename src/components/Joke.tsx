import {
  Box,
  Button,
  Card,
  Container,
  Skeleton,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import type { JokeData } from "../typescript/interface/joke.interface";

const Joke = () => {
  const [randomJoke, setRandomJoke] = useState<JokeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateJoke = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://official-joke-api.appspot.com/random_joke",
      );
      if (response) setRandomJoke(response.data);
    } catch (error) {
      setError("Unable to fetch joke");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Container
      maxWidth="sm"
      sx={{
        background: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        border: "1px solid rgba(255,255,255,0.3)",
        borderRadius: "10px",
        p: 4,
        display: "flex",
        flexDirection: "column",
        mt: 20,
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{ textAlign: "center", fontWeight: "bold" }}
        >
          Random Joke Generator
        </Typography>
        {loading ? (
          <Box sx={{mt:4}}>
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
          </Box>
        ) : error ? (
          <Card
            sx={{
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(60px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              px: 4,
              py: 2,
              mt: 4,
            }}
          >
            <Typography variant="subtitle1">{error}</Typography>
          </Card>
        ) : (
          randomJoke && (
            <Card
              sx={{
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(60px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
                px: 4,
                py: 2,
                mt:4
              }}
            >
              <Typography variant="subtitle1">{randomJoke?.setup}</Typography>
              <Typography variant="subtitle1">{randomJoke?.punchline}</Typography>
            </Card>
          )
        )}
        <Button
          variant="contained"
          onClick={generateJoke}
          sx={{ display: "block", mx: "auto", mt: 4 }}
        >
          Generate Joke
        </Button>
      </Box>
    </Container>
  );
};

export default Joke;
