export interface WebsiteSection {
  id: string;
  type: 'navbar' | 'hero' | 'about' | 'services' | 'contact' | 'footer';
  title: string;
  content: any;
  code: string;
}

export interface GeneratedWebsite {
  name: string;
  description: string;
  theme: {
    primaryColor: string;
    fontFamily: string;
  };
  sections: WebsiteSection[];
}

export interface GenerationResponse {
  name: string;
  description: string;
  theme: {
    primaryColor: string;
    fontFamily: string;
  };
  sections: WebsiteSection[];
}
