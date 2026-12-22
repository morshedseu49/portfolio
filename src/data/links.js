import { contactInfo } from './contact';

const find = (title) => contactInfo.find((item) => item.title === title);

export const email = find('Email');
export const phone = find('Phone');
export const linkedin = find('LinkedIn');
export const recommendations = `${linkedin.href}/details/recommendations/`;
export const github = find('GitHub');
export const resumeUrl = '/Golam_Morshed_Resume.pdf';
export const external = { target: '_blank', rel: 'noopener noreferrer' };
