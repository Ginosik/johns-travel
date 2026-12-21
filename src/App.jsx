import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { getPostById, getPostByPath, getPublishedPostNeighbors } from "./data/posts.js";
import DayPostPage from "./pages/DayPostPage.jsx";
import AdventuresPage from "./pages/AdventuresPage.jsx";
import Ecos from "./pages/Ecos.jsx";
import Mercado from "./pages/Mercado.jsx";
import DevWordsPage from "./pages/DevWordsPage.jsx";
import FeedPage from "./pages/FeedPage.jsx";
import MauikaPage from "./pages/MauikaPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import MarianaPage from "./pages/MarianaPage.jsx";
import TripMapPage from "./pages/TripMapPage.jsx";
import { clearActiveAudio, setActiveAudio, stopActiveAudio } from "./utils/audioController.js";

function StoryRoute({ initialPlayback }) {
  const { pathname } = useLocation();
  const post = getPostByPath(pathname.replace(/\/+$/, ""));

  if (!post) return <NotFoundPage />;

  const { previousPost, nextPost } = getPublishedPostNeighbors(post.id);
  const postPlayback = initialPlayback?.postId === post.id ? initialPlayback : null;

  return (
    <DayPostPage
      initialPlayback={postPlayback}
      nextPost={nextPost}
      post={post}
      previousPost={previousPost}
      key={post.id}
    />
  );
}

function App() {
  const [initialPlayback, setInitialPlayback] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!initialPlayback) return;

    const playbackPost = getPostById(initialPlayback.postId);
    const isStoryPath = location.pathname.startsWith("/day/") || location.pathname.startsWith("/hindi/");
    if (isStoryPath && playbackPost?.href !== location.pathname) {
      setInitialPlayback(null);
    }
  }, [initialPlayback, location.pathname]);

  function navigateToPost(postId, event) {
    event?.preventDefault();

    const post = getPostById(postId);
    if (!post) {
      stopActiveAudio();
      setInitialPlayback(null);
      navigate(`/day/${postId}`);
      return;
    }

    const firstMessage = post.story.conversation[0];
    const audioPath = post.story.getAudioPath(firstMessage, 0);
    const audio = new Audio(audioPath);

    setActiveAudio(audio);
    audio.addEventListener("ended", () => clearActiveAudio(audio), { once: true });
    audio.addEventListener("error", () => clearActiveAudio(audio), { once: true });
    audio.play().catch(() => clearActiveAudio(audio));
    setInitialPlayback({ postId, audio, audioPath });
    navigate(post.href);
  }

  return (
    <Routes>
      <Route path="/" element={<FeedPage onOpenPost={navigateToPost} />} />
      <Route path="/day/:dayNumber" element={<StoryRoute initialPlayback={initialPlayback} />} />
      <Route path="/hindi/:lessonNumber" element={<StoryRoute initialPlayback={initialPlayback} />} />
      <Route path="/mariana" element={<MarianaPage />} />
      <Route path="/maluzinha" element={<Navigate to="/mauika" replace />} />
      <Route path="/maiuka" element={<Navigate to="/mauika" replace />} />
      <Route path="/mauika" element={<MauikaPage />} />
      <Route path="/day1.html" element={<Navigate to="/day/1" replace />} />
      <Route path="/trip-map" element={<TripMapPage onOpenPost={navigateToPost} />} />
      <Route path="/aventuras" element={<AdventuresPage />} />
      <Route path="/ecos" element={<Ecos />} />
      <Route path="/mercado" element={<Mercado />} />
      <Route path="/dev/words" element={<DevWordsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
