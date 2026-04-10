export type TrackDetailsSource = {
  id: string;
  attributes: {
    title: string;
    lyrics: string | null;
  };
};

type GetTrackDetailsOutput = {
  data: TrackDetailsSource
}

export async function getTrackById(trackId: string): Promise<TrackDetailsSource> {
  const response = await fetch(
    `https://musicfun.it-incubator.app/api/1.0/playlists/tracks/${trackId}`,
    {
      headers: {
        "api-key": "5371e2b1-2850-4cab-bcea-d33195709358",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Ошибка: ${response.status}`);
  }

  const json: GetTrackDetailsOutput = await response.json();
  return json.data;
}

type TrackAttachment = {
  url: string
}

type TrackListItemOutputAttributes = {
    title: string,
    attachments: Array<TrackAttachment>
  }

export type TrackListItemOutput ={
  id: string,
  attributes: TrackListItemOutputAttributes
}

type GetTrackListOutput = {
  data: Array<TrackListItemOutput>
}

export async function getTasks(): Promise<Array<TrackListItemOutput>> {
  const response = await fetch(
    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks",
    {
      headers: {
        "api-key": "5371e2b1-2850-4cab-bcea-d33195709358",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Ошибка: ${response.status}`);
  }

  const json: GetTrackListOutput = await response.json();
  return (json.data);
}
