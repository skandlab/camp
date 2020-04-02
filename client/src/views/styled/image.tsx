import React from "react";
import { Image } from "semantic-ui-react";

export const AppImage = (props: { src: string; alt: string }) => (
	<Image src={props.src} alt={props.alt} centered fluid />
);
