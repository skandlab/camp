import React from "react";
import { Grid, Divider, Header, Responsive } from "semantic-ui-react";
import { ROUTE_PATHWAY_SEARCH, ROUTE_HEATMAP } from "../../../utils/constants";
import { SegmentMessage } from "./__segmentMessage__";

export const Features = () => (
	<>
		<Grid.Row centered>
			<Grid.Column width="8" textAlign="center">
				<Header as="h1">What we offer</Header>
			</Grid.Column>
		</Grid.Row>

		<Grid.Row centered verticalAlign="middle">
			<Responsive minWidth={1005}>
				<Divider vertical>Or</Divider>
			</Responsive>
			<SegmentMessage
				title="Browse Pathways"
				icon="search"
				buttonText="Let's browse"
				buttonHref={ROUTE_PATHWAY_SEARCH}
			>
				<p>
					For a single pathway and tumor type, view{" "}
					<q>
						log<sub>2</sub> fold change
					</q>{" "}
					as well as metabolic pathway across :-
				</p>
			</SegmentMessage>
			<Grid.Column only="computer" />
			<Grid.Column only="computer" />
			<SegmentMessage
				title="Compare Pathways"
				icon="th"
				buttonText="Give it a try"
				buttonHref={ROUTE_HEATMAP}
			>
				<p>
					A heatmap of{" "}
					<q>
						log<sub>2</sub> fold change
					</q>{" "}
					across tumors and pathways. Heatmaps are available for :-
				</p>
			</SegmentMessage>
		</Grid.Row>
	</>
);
