import React from "react";
import { Grid, Image, Message, Button, Popup } from "semantic-ui-react";
import { RouteComponentProps } from "react-router-dom";
import { handle_api_call } from "../../utils/request_handler";

import { TypeRouterProps, TypeInfoData, OPTIONS } from "../../utils/constants";

import { urlPathwayInfoData, urlPathwayImage } from "../../utils/api";
import { PlotBar } from "../plots/plot_bar";
import { history } from "./index";

interface Props extends RouteComponentProps<TypeRouterProps> {}

interface State extends TypeInfoData {}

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
		handle_api_call(
			urlPathwayInfoData({ ...this.props.match.params })
		).then(resp => this.setState({ ...resp.data }));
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
				<Grid.Row>
					<Grid.Column />
					<Grid.Column>
						<Popup
							trigger={
								<Button
									circular
									icon="home"
									color="black"
									onClick={() => history.push("/")}
								/>
							}
							content="home"
						/>
					</Grid.Column>
					<Grid.Column width={5}>
						<Message size="tiny">
							<b>{__headings__}</b>
							{" - "}
							<em>
								log<sub>2</sub> fold change
							</em>
						</Message>
					</Grid.Column>
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column width={10}>
						<Image
							src={urlPathwayImage({
								...this.props.match.params
							})}
							centered
							fluid
							alt={__headings__}
						/>
					</Grid.Column>
					<Grid.Column width={4}>
						<PlotBar {...this.state} />
					</Grid.Column>
				</Grid.Row>
			</>
		);
	}
}
