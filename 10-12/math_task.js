function calculateMathExpression(x, y, z) {
    // Вычисляем первую часть: натуральный логарифм модуля
    const part1 = Math.log(Math.abs(y - Math.sqrt(Math.abs(x))));
    
    // Вычисляем вторую часть выражения
    const part2 = x - (y / (z + Math.pow(x, 2) / 4));
    
    // Возвращаем результат через оператор return (Пункт 4.3)
    return part1 * part2;
}