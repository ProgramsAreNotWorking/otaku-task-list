import { date } from "../customtypes/customTypeDate";

export const getCurrentDate = () => {
    const date = new Date();

    let day = date.getDate();
    let month = date.getMonth();
    let year = date.getFullYear();

    return `${year}/${month}/${day}`;
}

export const getNormalizedDate = (date: Date) => {
    let day = date.getDate();
    let month = date.getMonth();
    let year = date.getFullYear();

    return `${year}/${month}/${day}`;
}

export const createDate = (year: number, month: number, day: number) => {
    let date = new Date(year, month, day)
    return date;
}