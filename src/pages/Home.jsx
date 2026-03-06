import React from 'react';
import './Home.css';
import Slider from '../components/Slider';
import memoryVideo from '../assets/memory_3-video.mp4';
import finalVideo from '../assets/video_1.MP4';
import finalVideo2 from '../assets/video_2.mp4';
import finalVideo3 from '../assets/video_3.mp4';

function Home() {
  const introBlocks = [
    {
      title: 'Как мы познакомились',
      text: 'Это был конец лета, 30-е августа 2025-го, я отправил ей стикер с динозавром будто я недоразвитый..',
      detail:
        'Я написал ей и лег спать, проспав до середины ночи я увидел, что она ответила и до сих пор в сети. Когда я узнал, что она слушает ту же музыку, что и я, я понял, что походу влюбился. Я смотрел на её фотографии и думал, какая же она красивая. Но я реально боялся что я "сыночка-корзиночка" и она не будет со мной общаться.',
      image: require('../assets/meeting-photo_1.png'),
    },
    {
      title: 'Первая встреча',
      text: 'Мы встретились возле университета. Она возможно не знает..',
      detail:
        '..но у меня очень сильно дрожали ноги от предстоящего момента, да и в целом всю встречу я волновался, хоть может по мне было и не заметно. В моменте я ощущал себя потерянным, будто забыл как знакомиться с людьми и о чем вообще говорить, но то, какая она милая и запах её духов, как-будто чаровали меня, что мне вовсе не важны были условия, я просто хотел быть рядом с ней.',
      image: require('../assets/meeting-photo_2.png'),
    },
  ];

  const [modalIndex, setModalIndex] = React.useState(null);
  const [showAfterGiftText, setShowAfterGiftText] = React.useState(false);

  const openModal = (i) => setModalIndex(i);
  const closeModal = () => setModalIndex(null);

  const videoRef = React.useRef(null);
  const finalVideoRef = React.useRef(null);
  const finalVideoRef2 = React.useRef(null);
  const finalVideoRef3 = React.useRef(null);

  React.useEffect(() => {
    const mainVideo = videoRef.current;
    const finalVideoEl = finalVideoRef.current;
    const finalVideoEl2 = finalVideoRef2.current;
    const finalVideoEl3 = finalVideoRef3.current;

    if (!mainVideo && !finalVideoEl && !finalVideoEl2 && !finalVideoEl3) return;

    const setupAutoPlay = (video) => {
      if (!video) return () => {};

      video.volume = 0;
      video.muted = true;

      const tryPlay = async () => {
        try {
          await video.play();
          video.muted = false;
        } catch (e) {}
      };

      const pause = () => {
        try {
          video.pause();
        } catch (e) {}
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            tryPlay();
          } else {
            pause();
          }
        },
        { threshold: [0, 0.3, 0.6, 0.9, 1] }
      );

      observer.observe(video);

      return () => observer.disconnect();
    };

    const cleanupMain = setupAutoPlay(mainVideo);
    const cleanupFinal = setupAutoPlay(finalVideoEl);
    const cleanupFinal2 = setupAutoPlay(finalVideoEl2);
    const cleanupFinal3 = setupAutoPlay(finalVideoEl3);

    return () => {
      cleanupMain();
      cleanupFinal();
      cleanupFinal2();
      cleanupFinal3();
    };
  }, []);

  const handleGiftClick = () => {
    setModalIndex(-1);

    setShowAfterGiftText(true);
  };

  const giftModalText = '😈 сиксевен 😈';

  const afterGiftText =
    'Ладно, пошутили и хватит. Милая, я люблю тебя, ты самая красивая и прикольная девочка в мире. Я хочу чтоб ты всегда улыбалась как ты это делаешь, не хочу видеть твоих слёз, а если и хочу - то только слёзы радости. Ты умница и всегда со всем сможешь управиться, да, жизнь такая штука, любит насолить, но главное держать себя в руках, а ты как раз это умеешь, ты молодец, солнышко. Принимай остальные подарки, надеюсь, тебе понравится';

  return (
    <main className="home">
      <section className="intro" id="home">
        <h1>Это моя Сонечка</h1>
        <p style={{ marginBottom: '30px', color: '#616161' }}>
          И то, как я сильно её люблю
        </p>
      </section>

      <section className="photo-slider">
        <Slider />
      </section>

      <section className="intro-list" id="meeting">
        <h2>Наше знакомство</h2>
        <div className="intro-items">
          {introBlocks.map((b, idx) => (
            <div key={idx} className="intro-item" onClick={() => openModal(idx)}>
              <div className="intro-text">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="memories-section" id="memories">
        <h2>Воспоминания</h2>

        <div className="memories-text">
          <img
            src={require('../assets/photo_4.jpg')}
            alt="воспоминание"
            className="memories-photo"
          />
          <p>
            Я помню, как сильно переживал и хотел признаться в первый день ещё во
            время нашей встречи, что я влюбился в неё, но был не уверен насчет
            взаимности и решил подождать. Но вечером я все-таки решился и всё
            оказалось взаимно! Ура-ура, я был так счастлив в тот момент!! <br />
            <br />
            С того момента, как мне кажется, было достаточно всего, что могло
            запомниться, но я решил выделить самые главные для себя.
          </p>
        </div>

        <div className="memories-text memory-item">
          <h2>Стендап</h2>
          <img
            src={require('../assets/memory_1.jpg')}
            alt="еще воспоминание"
            className="memories-photo"
          />
          <p>
            Мы ходили с ней на стендап, возможно у меня постаревший мозг, но мне
            нравится смотреть как какие-то мужики шутят на сцене. Она сказала,
            что ей тоже понравилось (надеюсь это правда). Вечер был прекрасным,
            а особенно была прекрасна она. После этого мы поехали к ней, но потом
            мне пришлось мыть посуду 🙁
          </p>
        </div>

        <div className="memories-text memory-item">
          <h2>Человек Бензопила</h2>
          <img
            src={require('../assets/memory_2.jpg')}
            alt="еще воспоминание"
            className="memories-photo"
          />
          <p>
            Я очень долго ждал этот фильм, но идти один без неё я не мог, поэтому
            мы посмотрели весь сериал и потом пошли в кино. Хоть мы особо и не
            говорили во время сеанса, для меня все наши активности очень важны,
            они показывают как она доверяет мне и готова ради меня на всё. А
            после кино кстати снова пришлось мыть посуду 🙁
          </p>
        </div>

        <div className="memories-text memory-item">
          <h2>Мир в бутылке</h2>
          <img
            src={require('../assets/memory_3.jpg')}
            alt="еще воспоминание"
            className="memories-photo"
          />
          <p>
            Отличное времяпровождение вдвоем, уютно и комфортно залипаем в компик
            вместе. На самом деле меня очень быстро выматывают игры подобные
            Майнкрафту, но с ней я был готов хоть каждый день заходить и играть
            дальше. <br />
            Соня кстати очень крутой игрок в Майнкрафт, очень много фишек знает и
            умеет. Вот, например, как она отважно дерется со свинозомби в адской
            бутылке:
          </p>

          <video
            ref={videoRef}
            className="memories-video pink-player"
            controls
            playsInline
            preload="metadata"
          >
            <source src={memoryVideo} type="video/mp4" />
            Ваш браузер не поддерживает видео тег.
          </video>
        </div>

        <div className="memories-text memory-item final-block">
          <p className="final-text">
            И вот конец всего этого, а значит и самое интересное на подходе!
          </p>

          <video
            ref={finalVideoRef}
            className="memories-video pink-player final-video"
            controls
            playsInline
            preload="metadata"
          >
            <source src={finalVideo} type="video/mp4" />
            Ваш браузер не поддерживает видео тег.
          </video>

          <video
            ref={finalVideoRef2}
            className="memories-video pink-player final-video"
            controls
            playsInline
            preload="metadata"
          >
            <source src={finalVideo2} type="video/mp4" />
            Ваш браузер не поддерживает видео тег.
          </video>

          <video
            ref={finalVideoRef3}
            className="memories-video pink-player final-video"
            controls
            playsInline
            preload="metadata"
          >
            <source src={finalVideo3} type="video/mp4" />
            Ваш браузер не поддерживает видео тег.
          </video>

          <p className="final-caption">
            мой самые любимые кружки, которые я всегда пересматриваю <br />
            ты такая красивая, солнышко
          </p>

          <button className="gift-button" onClick={handleGiftClick}>
            Нажми сюда 🎁
          </button>

          {showAfterGiftText && (
            <div className="after-gift-text">
              <p>{afterGiftText}</p>
            </div>
          )}
        </div>
      </section>

      {modalIndex !== null && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            {modalIndex === -1 ? (
              <div className="modal-text">
                <h3>Секретик</h3>
                <p>{giftModalText}</p>
              </div>
            ) : (
              <>
                <div className="modal-text">
                  <h3>{introBlocks[modalIndex].title}</h3>
                </div>

                <div className="modal-image">
                  {introBlocks[modalIndex].image ? (
                    <img src={introBlocks[modalIndex].image} alt="" />
                  ) : null}
                </div>

                <div className="modal-text">
                  <p>{introBlocks[modalIndex].detail || introBlocks[modalIndex].text}</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default Home;