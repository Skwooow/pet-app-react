import React from 'react';
import Header from '../components/Header';
import FooterNav from '../components/FooterNav';

const Videos = () => {
  const videoList = [
    {
      id: 1,
      title: "Собака и поводок",
      thumbnail: "https://avatars.mds.yandex.net/i?id=8cdf7aa2f429fe0193459195aca567da_l-9871403-images-thumbs&n=13",
      url: "https://rutube.ru/video/053fd0f7e724a8b17a668e51e12cdff8/?r=wd",
    },
    {
      id: 2,
      title: "Основы дрессировки",
      thumbnail: "https://cdn.mos.cms.futurecdn.net/w5stxsNdPWvFXLEwt66Pkc-1920-80.jpg",
      url: "https://rutube.ru/video/b6cd4847ea6ec23a4448cc09fb0697f9/?r=wd",
    },
    {
      id: 3,
      title: "Уход за шерстью",
      thumbnail: "https://images.airtasker.com/v7/https://airtasker-seo-assets-prod.s3.amazonaws.com/en_AU/1733059324263-dog-washers-near-me.jpg",
      url: "https://rutube.ru/video/84e01465423dad297396d88ca885c8f4/?r=wd",
    },
    {
      id: 4,
      title: "Грызет мебель?",
      thumbnail: "https://cs16.pikabu.ru/s/2025/06/10/14/vnqsjeod_s.jpg",
      url: "https://rutube.ru/video/2f010f952b3da251f904a76a39c42c88/?r=wd",
    }
  ];

  return (
    <div className="videos-page">
      <Header showBack={true} title="Видео" />

      <div className="videos-page__search-container">
        <input
          type="text"
          placeholder="Поиск по видео..."
          className="videos-page__search-input"
        />
        <button className="videos-page__search-button">🔍</button>
      </div>

      <div className="videos-page__video-list">
        {videoList.map(video => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="videos-page__video-item"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="videos-page__video-thumbnail"
            />
            <div className="videos-page__video-info"> <h3 className="videos-page__video-title">{video.title}</h3> </div>
            <div className="videos-page__play-overlay"> ▶ </div>
          </a>
        ))}
      </div>
      <FooterNav />
    </div>
  );
};

export default Videos;