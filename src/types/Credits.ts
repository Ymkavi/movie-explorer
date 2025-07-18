export interface CastMember {
  id: string;
  name: string;
  original_name: string;
  profile_path: string;
  character: string;
}

export interface CrewMember {
  id: string;
  name: string;
  original_name: string;
  job: string;
}

interface Credits {
  cast: CastMember[];
  crew: CrewMember[];
}

export default Credits;
