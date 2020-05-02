import React from "react";
import { SearchMenu } from "./searchMenu";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";
import { DropdownItemProps, Grid, Dimmer, Loader } from "semantic-ui-react";
import { OPTIONS } from "../../../utils/constants";
import { browserHistory } from "../../../utils/browserHistory";
import { GridColumn } from "../../styled/gridColumn";

import { RouteComponentProps } from "react-router";
import {
	InterfaceExpression,
	InterfaceBrowseOptions
} from "../../../utils/interfaces";
import {
	requestBrowseOptions,
	requestBarplotExpdata
} from "../../../utils/backendRequests";
import { ROUTES } from "../../../utils/routes";

interface Props
	extends RouteComponentProps<{
		routeTumorType: string;
		routePathwayKeggId: string;
	}> {}

export interface State extends InterfaceBrowseOptions {
	currentPathwayOption: DropdownItemProps;
	currentTumorOption: DropdownItemProps;
	data_barplot: InterfaceExpression[];
	is_fetching_data: boolean;
}

export class SearchPage extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			pathwayOptions: [],
			tumorOptions: [],
			data_barplot: [],
			is_fetching_data: false,
			currentPathwayOption: {},
			currentTumorOption: {}
		};
	}

	// for window.scrollby
	imageRef = React.createRef<HTMLDivElement>();

	componentDidMount() {
		requestBrowseOptions()
			.then(resp => {
				// get options from backend
				let {
					pathwayOptions,
					tumorOptions
				} = resp.data as InterfaceBrowseOptions;

				// get params from route
				let {
					routePathwayKeggId,
					routeTumorType
				} = this.props.match.params;

				// only if routePathwayKeggId and tumorTypeText present on url
				// if present, then get value from tumorOptions data structure
				if (
					routePathwayKeggId !== undefined &&
					routeTumorType !== undefined
				) {
					let currentPathwayOption = pathwayOptions.filter(
						option =>
							option.value === routePathwayKeggId.toLowerCase()
					)[0];
					let currentTumorOption = tumorOptions.filter(
						option => option.value === routeTumorType.toLowerCase()
					)[0];

					requestBarplotExpdata(
						currentPathwayOption.value as string,
						currentTumorOption.value as string,
						"all"
					)
						.then(response =>
							this.setState({
								is_fetching_data: false,
								data_barplot: response.data,
								currentPathwayOption: currentPathwayOption,
								currentTumorOption: currentTumorOption,
								pathwayOptions: pathwayOptions,
								tumorOptions: tumorOptions
							})
						)
						.catch(_ => browserHistory.push(ROUTES.Error.push()));
				} else {
					this.setState({
						is_fetching_data: false,
						pathwayOptions: pathwayOptions,
						tumorOptions: tumorOptions
					});
				}
			})
			.catch(_ => browserHistory.push(ROUTES.Error.push()));
	}

	handle_submitButton = (
		currentPathwayOption: DropdownItemProps,
		currentTumorOption: DropdownItemProps
	) =>
		// turn on loading
		this.setState(
			{
				is_fetching_data: true
			},
			() =>
				// get data
				requestBarplotExpdata(
					currentPathwayOption.value as string,
					currentTumorOption.value as string,
					"all"
				)
					.then(response =>
						this.setState(
							{
								data_barplot: response.data,
								is_fetching_data: false,
								currentPathwayOption: currentPathwayOption,
								currentTumorOption: currentTumorOption
							},
							() => {
								// change url
								browserHistory.push(
									ROUTES.Browse.push(
										currentPathwayOption.value as string,
										currentTumorOption.text as string
									)
								);

								// scrollTo image
								this.imageRef.current &&
									window.scrollTo(
										0,
										this.imageRef.current.offsetTop
									);
							}
						)
					)
					.catch(_ => browserHistory.push(ROUTES.Error.push()))
		);

	render() {
		return this.state.pathwayOptions.length > 0 &&
			this.state.tumorOptions.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn>
						<SearchMenu {...this.state} {...this} />
					</GridColumn>
				</Grid.Row>
				{this.state.data_barplot.length > 0 && (
					<>
						<div ref={this.imageRef} />
						<PathwayBrowseImages
							imageData={OPTIONS}
							{...this.state}
						/>
					</>
				)}
			</>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
