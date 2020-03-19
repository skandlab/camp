import React from "react";
import { SemanticICONS } from "semantic-ui-react/dist/commonjs/generic";
import { Grid, Segment, Header, Icon, List, Button } from "semantic-ui-react";
import { browserHistory } from "../../../utils/browser_history";

export const SegmentMessage: React.FunctionComponent<{
	title: string;
	icon: SemanticICONS;
	buttonText: string;
	buttonHref: string;
}> = props => (
	<Grid.Column widescreen="4" computer="6" tablet="12" textAlign="left">
		<Segment padded="very">
			<Header as="h1">
				<Icon name={props.icon} />
				{props.title}
			</Header>
			{props.children}
			<List bulleted>
				<List.Item>cancer v/s stroma</List.Item>
				<List.Item>cancer v/s normal</List.Item>
				<List.Item>cancer v/s cell-line</List.Item>
			</List>
			<Button
				as="a"
				size="large"
				color="teal"
				attached="bottom"
				onClick={() => browserHistory.push(props.buttonHref)}
			>
				{props.buttonText}
			</Button>
		</Segment>
	</Grid.Column>
);
