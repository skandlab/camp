import React, { Component } from "react";
import { DropdownItemProps, Grid, Loader, Dimmer } from "semantic-ui-react";

import { OPTIONS, TypeComparision } from "../../../utils/constants";

import { browserHistory } from "../../../utils/browserHistory";
import { HeatMapMenu } from "./menu";
import { RouteComponentProps } from "react-router";
import axios from "axios";
import { GridColumn } from "../../styled/gridColumn";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";
import {
	InterfaceFoldchangePerComparisiontype,
	InterfaceExpression,
	InterfaceMappingGenePathways
} from "../../../utils/interfaces";
import {
	requestMappingGenePathwayOptions,
	requestHeatmapFoldchangeData,
	requestBarplotExpdata
} from "../../../utils/backendRequests";
import { ROUTES } from "../../../utils/routes";

interface Props
	extends RouteComponentProps<{
		routeComparisionType: TypeComparision;
		routePathwayKeggId: string;
		routeTumorType: string;
	}> {}

interface State {
	/* required for intial render */
	/*
	for menu
	*/
	data_mapGenePathway: InterfaceMappingGenePathways[];
	currentComparisionTypeOption: DropdownItemProps;

	/*
	for heatmap
	*/
	is_fetching_data_foldchangePerComparisiontype: boolean;
	data_heatmap: InterfaceFoldchangePerComparisiontype;

	/* on heatmap click */
	/*
	for image
	*/
	is_fetching_data_exp: boolean;
	currentPathwayKeggId: string;
	currentTumorType: string;
	data_barplot: InterfaceExpression[];
}

export class HeatMapPage extends Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			data_mapGenePathway: [],
			is_fetching_data_foldchangePerComparisiontype: false,
			currentComparisionTypeOption: OPTIONS[0],
			is_fetching_data_exp: false,
			data_heatmap: {
				pathways: [],
				foldChangeValues: [],
				tumorTypes: [],
				keggIds: [],
				tumorTypesAbbr: []
			},
			currentPathwayKeggId: "",
			currentTumorType: "",
			data_barplot: []
		};
	}

	// for window.scrollby
	imageRef = React.createRef<HTMLDivElement>();

	/*
	 * get data for mapping genes to pathways
	 * get tumorOptions, pathwayOptions
	 *
	 * get heatmap data for each comparision type
	 * update default filtergene to first data in response
	 */
	componentDidMount() {
		// get params from route
		let {
			routeComparisionType,
			routePathwayKeggId,
			routeTumorType // maybe in lowercase
		} = this.props.match.params;
		if (routeComparisionType === undefined) {
			routeComparisionType = OPTIONS[0].value as TypeComparision;
		}

		let axios_request_array = [
			requestMappingGenePathwayOptions(),
			requestHeatmapFoldchangeData(routeComparisionType)
		];
		if (routePathwayKeggId !== undefined && routeTumorType !== undefined) {
			axios_request_array.push(
				requestBarplotExpdata(
					routeComparisionType,
					routePathwayKeggId,
					routeTumorType
				)
			);
		}

		axios
			.all(axios_request_array)
			.then(resp =>
				this.setState({
					data_mapGenePathway: resp[0].data,
					data_heatmap: resp[1].data,
					data_barplot:
						axios_request_array.length === 3
							? resp[2].data
							: this.state.data_barplot,
					is_fetching_data_foldchangePerComparisiontype: false,
					is_fetching_data_exp: false,
					currentComparisionTypeOption: OPTIONS.filter(
						option => option.value === routeComparisionType
					)[0],
					currentPathwayKeggId: routePathwayKeggId,
					currentTumorType: routeTumorType
				})
			)
			.catch(_ => browserHistory.push(ROUTES.Error.push()));
	}

	/**
	 * update the current `comparision` type changes
	 *
	 * update current `comparision type`
	 * get new comparision data
	 */
	update_comparisionTypeOption = (value: string) => {
		let comparisionType = OPTIONS.filter(
			option => option.value === value
		)[0];

		// turn on loading
		this.setState(
			{
				is_fetching_data_foldchangePerComparisiontype: true
			},
			() =>
				// get comparision data
				requestHeatmapFoldchangeData(comparisionType.value as string)
					.then(resp =>
						// update state
						this.setState(
							{
								currentComparisionTypeOption: comparisionType,
								data_heatmap: resp.data,
								data_barplot: [],
								is_fetching_data_foldchangePerComparisiontype: false
							},
							// change url
							() =>
								browserHistory.push(
									ROUTES.Compare.push(
										comparisionType.value as string
									)
								)
						)
					)
					.catch(_ => browserHistory.push(ROUTES.Error.push()))
		);
	};

	/**
	 * when heatmap is click
	 *
	 * turn on loading
	 * get barplot data, update state for image url
	 * change route
	 */
	handle_heatmapClick = (pathwayId: string, tumorType: string) => {
		let comparisionType = OPTIONS.filter(
			val => val.value === this.state.currentComparisionTypeOption.value
		)[0];

		// turn on loading
		this.setState({ is_fetching_data_exp: true }, () =>
			// get barplot data
			requestBarplotExpdata(
				pathwayId,
				tumorType,
				comparisionType.value as string
			)
				.then(resp =>
					// update state for image url
					// turn off loading
					this.setState(
						{
							is_fetching_data_exp: false,
							data_barplot: resp.data,
							currentPathwayKeggId: pathwayId,
							currentTumorType: tumorType
						},
						() => {
							// change url
							browserHistory.push(
								[
									ROUTES.Compare.routes[0],
									this.state.currentComparisionTypeOption
										.value as string,
									pathwayId,
									tumorType
								].join("/")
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
	};

	render() {
		return this.state.data_heatmap.tumorTypes.length > 0 ? (
			<>
				<Grid.Row centered>
					<GridColumn textAlign="left">
						<HeatMapMenu
							{...this.state}
							{...this}
							comparisionTypeOptions={OPTIONS}
						/>
					</GridColumn>
				</Grid.Row>
				{this.state.data_barplot.length !== 0 && (
					<>
						<div ref={this.imageRef} />
						<PathwayBrowseImages
							imageData={[
								this.state.currentComparisionTypeOption
							]}
							currentPathwayOption={{
								text: "",
								value: this.state.currentPathwayKeggId
							}}
							currentTumorOption={{
								text: this.state.currentTumorType,
								value: this.state.currentTumorType
							}} //usually capital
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
