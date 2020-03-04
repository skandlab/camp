import React from "react";
import { Grid, Image } from "semantic-ui-react";
import { RouteComponentProps } from "react-router-dom";
import { handle_api_call } from "../../utils/request_handler";

import { TypeRouterProps, TypeInfoData } from "../../utils/constants";

import { urlPathwayInfoData, urlPathwayImage } from "../../utils/api";
import { PlotBar } from "../plots/plot_bar";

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
		return (
			<Grid.Row centered>
				<Grid.Column width={8}>
					<Image
						src={urlPathwayImage({ ...this.props.match.params })}
						centered
						fluid
					/>
				</Grid.Column>
				<Grid.Column width={6}>
					<PlotBar {...this.state} />
				</Grid.Column>
			</Grid.Row>
		);
	}
}
