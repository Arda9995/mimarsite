export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  details: {
    client: string;
    area: string;
    duration: string;
    architect: string;
  };
  features: string[];
  gallery: string[];
}
