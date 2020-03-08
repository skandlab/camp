import React from "react";
import {
	Grid,
	Image,
	Message,
	Button,
	Popup,
	Responsive
} from "semantic-ui-react";
import { RouteComponentProps } from "react-router-dom";
import { handle_api_call } from "../../utils/request_handler";

import {
	TypeRouterProps,
	TypeInfoData,
	OPTIONS,
	ROUTE_ERROR
} from "../../utils/constants";

import { urlPathwayInfoData, urlPathwayImage } from "../../utils/api";
import { PlotBar } from "../plots/plot_bar";
import { browserHistory } from "../../utils/browser_history";

interface Props extends RouteComponentProps<TypeRouterProps> {}

interface State extends TypeInfoData {}

/*
button to be used in mobile and tablet mode
*/
const FixedButton = () => (
	<Responsive maxWidth={1005}>
		<Button
			className="tabletButton"
			circular
			icon="home"
			color="black"
			size="huge"
			hidden
			onClick={() => browserHistory.push("/")}
		/>
	</Responsive>
);

export class PathwayImage extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			columns: [],
			index: [],
			series0_values: [],
			series1_values: []
		};
	}

	componentDidMount() {
		handle_api_call(urlPathwayInfoData({ ...this.props.match.params }))
			.then(resp => this.setState({ ...resp.data }))
			.catch(_ => browserHistory.push(ROUTE_ERROR));
	}

	render() {
		let __headings__ =
			OPTIONS.filter(
				val => val.key === this.props.match.params.comparisionType
			)[0].text +
			" of " +
			this.props.match.params.tumorType;

		return (
			<>
				<FixedButton />
				<Grid.Row centered>
					<Grid.Column textAlign="center" only="computer">
						<Popup
							trigger={
								<Button
									circular
									icon="left arrow"
									color="black"
									onClick={() => browserHistory.push("/")}
								/>
							}
							content="home"
						/>
					</Grid.Column>
					<Grid.Column computer={5} tablet={15}>
						<Message size="tiny">
							<b>{__headings__}</b>
							{" - "}
							<em>
								log<sub>2</sub> fold change
							</em>
						</Message>
					</Grid.Column>
					<Grid.Column computer={10} only="computer" />
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column only="computer" />
					<Grid.Column computer={10} tablet={15}>
						<Image
							src={urlPathwayImage({
								...this.props.match.params
							})}
							centered
							fluid
							alt={__headings__}
						/>
					</Grid.Column>
					<Grid.Column computer={4} tablet={15}>
						<PlotBar {...this.state} />
					</Grid.Column>
					<Grid.Column only="computer" />
				</Grid.Row>
			</>
		);
	}
}
