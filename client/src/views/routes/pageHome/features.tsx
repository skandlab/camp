import React from "react";
import {
	Card,
	Icon,
	List,
	Button,
	SemanticICONS,
	Grid,
	Responsive,
	Divider
} from "semantic-ui-react";
import { browserHistory } from "../../../utils/browser_history";
import { GridColumn } from "../../styled/gridColumn";
import { ROUTE_PATHWAY_SEARCH, ROUTE_HEATMAP } from "../../../utils/constants";

interface Props {
	title: string;
	icon: SemanticICONS;
	buttonText: string;
	buttonHref: string;
	exampleText: string;
	exampleHref: string;
	children: React.ReactNode;
}

const FeatureCard = (props: Props) => (
	<Card style={{ width: "480px" }}>
		<Card.Content textAlign="left">
			<Card.Header as="h3">
				<Icon name={props.icon} />
				{props.title}
			</Card.Header>
			<Card.Description>
				{props.children}
				<List bulleted>
					<List.Item>cancer v/s stroma</List.Item>
					<List.Item>cancer v/s normal</List.Item>
					<List.Item>cancer v/s cell-line</List.Item>
				</List>
			</Card.Description>
		</Card.Content>
		<Card.Content>
			<small>
				<Icon name="linkify" circle />
				<a href={props.exampleHref}>{props.exampleText}</a>
			</small>
			<Button
				color="green"
				fluid
				onClick={() => browserHistory.push(props.buttonHref)}
			>
				{props.buttonText}
			</Button>
		</Card.Content>
	</Card>
);

export const Features = () => (
	<Grid.Row centered verticalAlign="middle">
		<GridColumn>
			<Card.Group centered>
				<FeatureCard
					title="Browse Pathways"
					icon="search"
					buttonText="Let's browse"
					buttonHref={ROUTE_PATHWAY_SEARCH}
					exampleText="visualize fold-change of oxidative phosphorylation in LUAD"
					exampleHref="/ui/search/00190/LUAD"
				>
					<p>
						For a single pathway and tumor type, view log
						<sub>2</sub> fold change data as well as metabolic
						pathway images across :-
					</p>
				</FeatureCard>
				<Responsive minWidth={1100}>
					<Divider vertical>Or</Divider>
				</Responsive>
				<FeatureCard
					title="Compare Pathways"
					icon="th"
					buttonText="Give it a try"
					buttonHref={ROUTE_HEATMAP}
					exampleText="visualize cancer vs cell-line fold-change of tryptophan metabolism in CRC"
					exampleHref="/ui/heatmap/cc/00380/CRC"
				>
					<p>
						A heatmap of log<sub>2</sub> fold change data across
						tumors and pathways. Heatmaps are available for :-
					</p>
				</FeatureCard>
			</Card.Group>
		</GridColumn>
	</Grid.Row>
);
