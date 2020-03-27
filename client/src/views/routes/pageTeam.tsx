import React from "react";
import { Grid, Card, Image, Icon } from "semantic-ui-react";
import { GridColumn } from "../designSystem/gridColumn";

interface Props {
	imageUrl: string;
	header: string;
	subHeader: string;
	jobDescription: string;
	email: string;
}

const MemberInfo = (props: Props) => (
	<Card>
		<Image src={props.imageUrl} wrapped ui={false} />
		<Card.Content>
			<Card.Header>{props.header}</Card.Header>
			<Card.Meta>
				<span className="date">{props.subHeader}</span>
			</Card.Meta>
			<Card.Description>{props.jobDescription}</Card.Description>
		</Card.Content>
		<Card.Content extra>
			<Icon name="user" />
			{props.email}
		</Card.Content>
	</Card>
);

const Members: Props[] = [
	{
		imageUrl:
			"https://react.semantic-ui.com/images/avatar/large/matthew.png",
		header: "Probhonjon Baruah",
		subHeader: "Joined in 2019",
		jobDescription: "Bioinformations Specialist",
		email: "baruahp@gis.a-star.edu.sg"
	},
	{
		imageUrl: "https://react.semantic-ui.com/images/avatar/large/molly.png",
		header: "Neha Rohatgi",
		subHeader: "Joined in 2017",
		jobDescription: "Post-Doc",
		email: "rohatgin@gis.a-star.edu.sg"
	},
	{
		imageUrl:
			"https://react.semantic-ui.com/images/avatar/large/daniel.jpg",
		header: "Anders Skanderup",
		subHeader: "Joined in 2015",
		jobDescription: "Principal Investigator",
		email: "skanderupamj@gis.a-star.edu.sg"
	}
];

export const PageTeam = () => (
	<Grid.Row centered>
		<GridColumn>
			<Card.Group centered stackable>
				{Members.map(props => (
					<MemberInfo {...props} key={props.email} />
				))}
			</Card.Group>
		</GridColumn>
	</Grid.Row>
);
