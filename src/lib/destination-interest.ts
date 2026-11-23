import { countryKey } from './stage-presentation'

type Destination = { nom: string; pays: string }

export type DestinationOption = { value: string; label: string }

export function destinationOption({ nom, pays }: Destination): DestinationOption {
  const nomKey = countryKey(nom)
  const paysKey = countryKey(pays)
  return nomKey === paysKey
    ? { value: paysKey, label: nom }
    : { value: nomKey + '~' + paysKey, label: nom + ' · ' + pays }
}

export function optionsDestinations(destinations: Destination[]): DestinationOption[] {
  return [...new Map(destinations.map((destination) => {
    const option = destinationOption(destination)
    return [option.value, option]
  })).values()]
}
